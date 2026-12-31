---
id: webhooks
title: "LearnQuestのWebhookを受け取る"
sidebar_label: "Webhook"
description: "お子さんがストップを終えたときや、課題が出されたときに、署名つきのメッセージを受け取ります。LearnQuestから来たかの確認と、再送の時期も説明します。"
---

# LearnQuestのWebhookを受け取る

Webhookは、何かが起きた瞬間に、指定のWebアドレスへ送るメッセージです。スクリプトが何度も問い合わせる必要はありません。

## アドレスを追加

1. [「連携」の「Webhook」](https://learnqai.aoneahsan.com/settings/developers?tab=webhooks)を開き、**アドレスを追加**を選びます。
2. `https://`で始まる公開アドレスを入力してください。プライベートネットワークとリダイレクトは受けつけません。
3. 知らせを受け取りたいものにチェックを入れ、シークレットをコピーします。シークレットは`whsec_`で始まります。
4. **テストを送信**を選びます。応答は**送信したもの**に表示されます。

## 何が送られますか？

| `type` | いつ | `data`の内容 |
|---|---|---|
| `progress.recorded` | ストップを終えたとき | `id`, `learner`, `land`, `stars`, `played_on` |
| `custom_activity.created` | アクティビティを作ったとき | アクティビティとその問題 |
| `custom_activity.updated` | アクティビティが変わったとき | アクティビティとその問題 |
| `custom_activity.deleted` | アクティビティが削除されたとき | `id` |
| `assignment.created` | クラスにクエストが出されたとき | `id`, `classroom_id`, `quest_id`, `quest_title`, `due_on`, `created_at` |
| `assignment.deleted` | 課題が取り消されたとき | `id` |

```json
{
  "type": "progress.recorded",
  "timestamp": "2026-12-20T15:04:09.000Z",
  "data": {
    "id": "0b6f2c1e-8d1c-4b57-9f0e-2f6f0d7f3a11",
    "learner": "7a4e90d2-55b3-4b0e-a0a6-0d5b7a3c9e42",
    "land": "science",
    "stars": 3,
    "played_on": "2026-12-20"
  }
}
```

`learner`は、APIが返すものと同じidです。名前がつくことは決してありません。

## LearnQuestから来たことを確かめる

公開アドレスにはだれでも送信できるので、メッセージを読む前に署名を確認してください。[Standard Webhooks](https://www.standardwebhooks.com)に従っており、すぐに使えるライブラリがあります。

Nodeの場合：

```js
import { Webhook } from 'standardwebhooks';

const webhook = new Webhook(process.env.LEARNQUEST_WEBHOOK_SECRET);

// rawBody is the text exactly as it arrived, before JSON.parse.
const message = webhook.verify(rawBody, {
  'webhook-id': request.headers['webhook-id'],
  'webhook-timestamp': request.headers['webhook-timestamp'],
  'webhook-signature': request.headers['webhook-signature'],
});
```

Pythonの場合：

```python
import os
from standardwebhooks import Webhook

webhook = Webhook(os.environ["LEARNQUEST_WEBHOOK_SECRET"])
message = webhook.verify(raw_body, headers)
```

ライブラリを使わないときは、シークレットの`whsec_`より後ろをbase64でデコードします。それを使って`id.timestamp.body`のHMAC-SHA256を作り、base64でエンコードして、`webhook-signature`の`v1,`より後ろとくらべます。タイムスタンプが5分より大きくずれていたら、メッセージを受けつけないでください。

## すぐに応答する

10秒以内に`2xx`のステータスを返し、時間のかかる処理はそのあとで行ってください。同じメッセージが2回届くことがあるので、`webhook-id`を覚えておき、処理ずみのものは飛ばします。

## アドレスが止まっているときは？

8回試します。すぐに1回、そのあと5秒、5分、30分、2時間、5時間、10時間、さらに10時間後です。

正しい応答が5日間1度もないと、そこへの送信を停止し、メールでお知らせします。`410 Gone`と応答したアドレスは、すぐに停止します。また動くようになったら、アドレスの横の**送信を再開**を選び、届かなかったメッセージの横の**もう一度送信**を選んでください。
