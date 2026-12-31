---
id: webhooks
title: "LearnQuest کے ویب ہک وصول کریں"
sidebar_label: "ویب ہک"
description: "بچہ پڑاؤ مکمل کرے یا کوئی تفویض دی جائے تو ایک دستخط شدہ پیغام پائیں۔ جانچیں کہ وہ واقعی LearnQuest سے آیا، اور دیکھیں کہ ہم اسے دوبارہ کب بھیجتے ہیں۔"
---

# LearnQuest کے ویب ہک وصول کریں

ویب ہک ایک پیغام ہے جو کچھ ہوتے ہی ہم آپ کے ویب پتے پر بھیجتے ہیں۔ آپ کے اسکرپٹ کو بار بار پوچھنا نہیں پڑتا۔

## پتا شامل کریں

1. [کنکشن، ویب ہک](https://learnqai.aoneahsan.com/settings/developers?tab=webhooks) کھولیں اور **پتا شامل کریں** چنیں۔
2. ہمیں ایسا عوامی پتا دیں جو `https://` سے شروع ہو۔ نجی نیٹ ورک اور ری ڈائریکٹ قبول نہیں کیے جاتے۔
3. جن باتوں کی خبر چاہیے ان پر نشان لگائیں، پھر راز کاپی کریں۔ یہ `whsec_` سے شروع ہوتا ہے۔
4. **آزمائشی پیغام بھیجیں** چنیں۔ جواب **ہم نے کیا بھیجا** کے نیچے نظر آتا ہے۔

## آپ کیا کیا بھیجتے ہیں؟

| `type` | کب | `data` میں کیا ہوتا ہے |
|---|---|---|
| `progress.recorded` | کوئی پڑاؤ مکمل ہو | `id`, `learner`, `land`, `stars`, `played_on` |
| `custom_activity.created` | آپ کوئی سرگرمی بنائیں | سرگرمی، اپنے سوالوں کے ساتھ |
| `custom_activity.updated` | کوئی سرگرمی بدلے | سرگرمی، اپنے سوالوں کے ساتھ |
| `custom_activity.deleted` | کوئی سرگرمی حذف ہو | `id` |
| `assignment.created` | کسی کلاس کو مہم دی جائے | `id`, `classroom_id`, `quest_id`, `quest_title`, `due_on`, `created_at` |
| `assignment.deleted` | کوئی تفویض ہٹائی جائے | `id` |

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

`learner` وہی شناختی نمبر ہے جو API آپ کو دیتا ہے۔ اس کے ساتھ نام کبھی نہیں آتا۔

## جانچیں کہ پیغام ہم ہی نے بھیجا

عوامی پتے پر کوئی بھی پیغام بھیج سکتا ہے، اس لیے پیغام پڑھنے سے پہلے اس کے دستخط جانچیں۔ ہم [Standard Webhooks](https://www.standardwebhooks.com) کے مطابق چلتے ہیں، جس کی بنی بنائی لائبریریاں موجود ہیں۔

Node میں:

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

Python میں:

```python
import os
from standardwebhooks import Webhook

webhook = Webhook(os.environ["LEARNQUEST_WEBHOOK_SECRET"])
message = webhook.verify(raw_body, headers)
```

لائبریری کے بغیر: راز میں `whsec_` کے بعد والا حصہ لیں اور اسے base64 سے ڈی کوڈ کریں۔ اس سے `id.timestamp.body` کا HMAC-SHA256 بنائیں، اسے base64 میں لکھیں، اور `webhook-signature` میں `v1,` کے بعد والے حصے سے ملائیں۔ اگر وقت کی مہر پانچ منٹ سے زیادہ آگے یا پیچھے ہو تو پیغام رد کر دیں۔

## جلدی جواب دیں

دس سیکنڈ کے اندر کوئی بھی `2xx` اسٹیٹس بھیجیں اور دیر والا کام بعد میں کریں۔ ایک ہی پیغام دو بار آ سکتا ہے، اس لیے ہر `webhook-id` یاد رکھیں اور جس پر کام ہو چکا ہو، اسے چھوڑ دیں۔

## اگر میرا پتا بند ہو تو؟

ہم آٹھ بار کوشش کرتے ہیں: فوراً، پھر 5 سیکنڈ، 5 منٹ، 30 منٹ، 2 گھنٹے، 5 گھنٹے، 10 گھنٹے اور مزید 10 گھنٹے بعد۔

پانچ دن تک ایک بھی ٹھیک جواب نہ ملے تو ہم وہاں بھیجنا روک دیتے ہیں اور آپ کو ای میل کرتے ہیں۔ جو پتا `410 Gone` جواب دے، وہ فوراً روک دیا جاتا ہے۔ جب آپ کا پتا دوبارہ چلنے لگے تو اس کے ساتھ **پھر سے بھیجیں** چنیں، اور جو پیغام رہ گیا ہو اس کے ساتھ **دوبارہ بھیجیں**۔
