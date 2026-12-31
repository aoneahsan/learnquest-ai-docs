---
id: api
title: "LearnQuest APIを使う"
sidebar_label: "API"
description: "アクセスキーを作り、クエストと終えたストップを読み取り、LearnQuest APIでクイズを作ります。ページ送り、上限、エラーを例つきで説明します。"
---

# LearnQuest APIを使う

APIは、ふつうのHTTPSとJSONで地図を読み取り、アクティビティを作ります。どのアドレスも、これで始まります。

```text
https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1
```

## キーを作る

1. [「連携」の「キー」](https://learnqai.aoneahsan.com/settings/developers?tab=keys)を開き、**キーを作る**を選びます。
2. キーを使うものがわかる名前をつけます。
3. できることにチェックを入れ、使える期間を30日、90日、365日から選びます。無期限にできるのは、何も変更できないキーだけです。
4. コピーします。キーは`lq_pat_`で始まります。

Webページや公開するコードには入れないでください。キーを持っている人は、チェックを入れたことをすべて行えます。

## 最初のリクエスト

```bash
export LEARNQUEST_KEY="lq_pat_..."

curl "https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1/quests?land.eq=science&limit=5" \
  -H "Authorization: Bearer $LEARNQUEST_KEY"
```

`GET /token`は、どのキーを送ったか、そのキーで何ができるかを返します。何かが断られたときは、まずこれを呼び出してみてください。

## 何を読み取り、何を変更できますか？

| アドレス | 読み取り | 作成 | 変更 | 削除 | 権限 |
|---|---|---|---|---|---|
| `/quests` | はい | | | | `quests:read` |
| `/activities` | はい | | | | `quests:read` |
| `/custom_activities` | はい | はい | はい | はい | `custom_activities:read`, `:write`, `:delete` |
| `/assignments` | はい | はい | | はい | `assignments:read`, `:write`, `:delete` |
| `/progress` | はい | | | | `progress:read` |

記録を1つだけ読むには、idをつけます。例：`/progress/{id}`。地図のアクティビティは、答えなしで返ります。

OpenAPI 3.1を読めるツールなら、[すべての説明](https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1/openapi.json)を読み込めます。キーはいりません。

## 絞り込み、並べ替え、ページ送り

絞り込みは、項目、ドット、比較の順に書きます。`land.eq=words`、`played_on.gte=2026-12-01`、`due_on.lte=2027-01-31`のようになります。ランドは`numbers`、`words`、`science`、`art`、`code`です。

1ページは20件です。`limit`で50件まで変えられます。続きがあるときは、応答にカーソルがついています。同じ絞り込みといっしょに、`cursor`として送り返してください。

```json
{
  "data": [
    {
      "id": "0b6f2c1e-8d1c-4b57-9f0e-2f6f0d7f3a11",
      "learner": "7a4e90d2-55b3-4b0e-a0a6-0d5b7a3c9e42",
      "land": "science",
      "stars": 3,
      "played_on": "2026-12-20"
    }
  ],
  "meta": { "next_cursor": "eyJ...", "limit": 20 }
}
```

最後のページでは、`next_cursor`が`null`になります。

## クイズを作る

```bash
curl -X POST "https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1/custom_activities" \
  -H "Authorization: Bearer $LEARNQUEST_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: volcano-quiz-1" \
  -d '{
    "title": "What comes out of a volcano?",
    "land": "science",
    "age_min": 6,
    "age_max": 9,
    "questions": [
      { "q": "What is melted rock called once it reaches the surface?",
        "options": ["Lava", "Sand", "Ice"],
        "answer": 0,
        "hint": "It glows." }
    ]
  }'
```

クイズは1〜20問、答えの選択肢はそれぞれ2〜6つです。`answer`は正解の位置で、0から数えます。

LearnQuestで承認するまでは、下書きのままです。APIで変更するとまた下書きに戻るので、大人が読んでいない問題がお子さんに出ることはありません。

`Idempotency-Key`は任意です。リクエストが時間切れになったら、24時間以内に同じキーでもう一度送ってください。2つ目が作られるのではなく、最初のクイズが返ります。

## 上限

1つのキーで、1分間に120回までリクエストできます。1日の回数はプランで決まります。どの応答にも、今の状況が`ratelimit-limit`、`ratelimit-remaining`、`ratelimit-reset`（単位は秒）で入っています。`429`が返ったら、`retry-after`の秒数だけ待ってください。

## うまくいかないとき

```json
{
  "error": {
    "code": "scope_required",
    "message": "...",
    "correlation_id": "req_4f1c2a9be07d5e63"
  }
}
```

| ステータス | `code` | どうすればよいか |
|---|---|---|
| 400 | `invalid_request` | `message`を読んでください。項目が足りないか、受け取れない値が入っています。 |
| 401 | `invalid_token` | キーがまちがっているか、終了したか、オフになっています。 |
| 403 | `scope_required` | その権限にチェックを入れたキーを作ってください。キーの権限をあとから増やすことはできません。 |
| 403 | `plan_limit` | プランの枠を使い切りました。 |
| 404 | `not_found` | 存在しないか、お使いのアカウントのものではありません。 |
| 409 | `conflict` | すでにあるか、LearnQuestのルールで断られました。どちらかは`message`に書かれています。 |
| 413 | `payload_too_large` | 64 KBより小さくして送ってください。 |
| 429 | `rate_limited` | 少し待ってから、もう一度試してください。 |
| 500 | `internal` | こちら側の問題です。`correlation_id`をお知らせください。 |

## キーを交換する

**交換**を選ぶと新しいキーが発行され、古いキーはあと24時間使えます。**オフにする**を選ぶと、キーはすぐに止まります。

キーをもう一度見られるのは、ログインしてから10分間です。2段階ログインがオンのときは、そのつど新しいコードを入力していただきます。
