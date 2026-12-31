---
id: webhooks
title: "接收 LearnQuest Webhook"
sidebar_label: "Webhooks"
description: "孩子完成站点或布置作业时，收到一条带签名的消息。检查它是否真的来自 LearnQuest，并了解我们什么时候会再次发送。"
---

# 接收 LearnQuest Webhook

Webhook 是事情一发生，我们就发送到你的网址的一条消息。你的脚本不用一直来问。

## 添加地址

1. 打开[连接，Webhook](https://learnqai.aoneahsan.com/settings/developers?tab=webhooks)，选择**添加地址**。
2. 请提供一个以 `https://` 开头的公开地址。私有网络和重定向会被拒绝。
3. 勾选你想收到的消息，再复制密钥。它以 `whsec_` 开头。
4. 选择**发送测试**。回应会显示在**我们发送过的内容**下面。

## 你们发送什么？

| `type` | 什么时候 | `data` 的内容 |
|---|---|---|
| `progress.recorded` | 完成了一个站点 | `id`, `learner`, `land`, `stars`, `played_on` |
| `custom_activity.created` | 你制作了一个活动 | 活动，连同它的题目 |
| `custom_activity.updated` | 一个活动有更改 | 活动，连同它的题目 |
| `custom_activity.deleted` | 一个活动被删除 | `id` |
| `assignment.created` | 给班级布置了一次探险 | `id`, `classroom_id`, `quest_id`, `quest_title`, `due_on`, `created_at` |
| `assignment.deleted` | 一份作业被移除 | `id` |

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

`learner` 和 API 给你的是同一个 id。它绝不会附带名字。

## 检查它是不是我们发的

任何人都可以向公开地址发送消息，所以读取之前请先检查签名。我们遵循 [Standard Webhooks](https://www.standardwebhooks.com)，那里有现成的库。

在 Node 中：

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

在 Python 中：

```python
import os
from standardwebhooks import Webhook

webhook = Webhook(os.environ["LEARNQUEST_WEBHOOK_SECRET"])
message = webhook.verify(raw_body, headers)
```

不使用库的话，取密钥中 `whsec_` 后面的部分，用 base64 解码。用它对 `id.timestamp.body` 计算 HMAC-SHA256，把结果编码成 base64，再和 `webhook-signature` 里 `v1,` 后面的部分比较。如果时间戳相差超过五分钟，就拒绝这条消息。

## 尽快回应

请在十秒内返回任意 `2xx` 状态，费时的工作之后再做。同一条消息可能送达两次，所以请记下每个 `webhook-id`，跳过已经处理过的。

## 我的地址出故障了怎么办？

我们会尝试八次：先立即发送，然后依次在 5 秒、5 分钟、30 分钟、2 小时、5 小时、10 小时和再过 10 小时后发送。

如果连续五天没有一次成功的回应，我们会停止向那里发送，并给你发邮件。返回 `410 Gone` 的地址会立即停止。你的地址恢复正常后，请选择地址旁边的**恢复发送**，再选择每条错过的消息旁边的**重新发送**。
