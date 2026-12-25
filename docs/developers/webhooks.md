---
id: webhooks
title: Receive LearnQuest webhooks
sidebar_label: Webhooks
description: "Get a signed message when a child finishes a stop or an assignment is set. Check that it really came from LearnQuest, and see when we send it again."
---

# Receive LearnQuest webhooks

A webhook is a message we send to your web address the moment something happens. Your script doesn't have to keep asking.

## Add an address

1. Open [Connections, Webhooks](https://learnqai.aoneahsan.com/settings/developers?tab=webhooks) and choose **Add an address**.
2. Give us a public address that starts with `https://`. Private networks and redirects are refused.
3. Tick what you want to hear about, then copy the secret. It starts with `whsec_`.
4. Choose **Send a test**. The answer shows up under **What we sent**.

## What do you send?

| `type` | When | `data` holds |
|---|---|---|
| `progress.recorded` | A stop is finished | `id`, `learner`, `land`, `stars`, `played_on` |
| `custom_activity.created` | You make an activity | The activity, with its questions |
| `custom_activity.updated` | An activity changes | The activity, with its questions |
| `custom_activity.deleted` | An activity is deleted | `id` |
| `assignment.created` | A quest is set for a class | `id`, `classroom_id`, `quest_id`, `quest_title`, `due_on`, `created_at` |
| `assignment.deleted` | An assignment is removed | `id` |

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

`learner` is the same id the API gives you. It never comes with a name.

## Check that it came from us

Anyone can post to a public address, so check the signature before you read the message. We follow [Standard Webhooks](https://www.standardwebhooks.com), which has ready-made libraries.

In Node:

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

In Python:

```python
import os
from standardwebhooks import Webhook

webhook = Webhook(os.environ["LEARNQUEST_WEBHOOK_SECRET"])
message = webhook.verify(raw_body, headers)
```

Without a library, take the secret after `whsec_` and decode it from base64. Use it to make an HMAC-SHA256 of `id.timestamp.body`, encode that as base64, and compare it with the part after `v1,` in `webhook-signature`. Turn the message away if the timestamp is more than five minutes off.

## Answer quickly

Send any `2xx` status within ten seconds and do the slow work afterwards. The same message can arrive twice, so remember each `webhook-id` and skip one you've already handled.

## What if my address is down?

We try eight times: at once, then after 5 seconds, 5 minutes, 30 minutes, 2 hours, 5 hours, 10 hours and 10 hours more.

After five days without one good answer we stop sending there and email you. An address that answers `410 Gone` is stopped straight away. Once yours works again, choose **Send again** next to the address, and **Send it again** next to any message you missed.
