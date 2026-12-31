---
id: webhooks
title: "استقبال Webhooks من LearnQuest"
sidebar_label: "Webhooks"
description: "استقبل رسالة موقّعة حين ينهي طفل محطة أو يُكلَّف بواجب. وتحقق من أنها جاءت فعلًا من LearnQuest، واعرف متى نعيد إرسالها."
---

# استقبال Webhooks من LearnQuest

الـ Webhook رسالة نرسلها إلى عنوانك على الويب لحظة حدوث شيء ما. فلا يحتاج برنامجك إلى أن يظل يسأل.

## إضافة عنوان

1. افتح [الاتصالات، Webhooks](https://learnqai.aoneahsan.com/settings/developers?tab=webhooks) واختر **إضافة عنوان**.
2. أعطنا عنوانًا عامًا يبدأ بـ `https://`. تُرفض الشبكات الخاصة وعمليات إعادة التوجيه.
3. حدّد ما تريد أن تعرف به، ثم انسخ المفتاح السري. يبدأ بـ `whsec_`.
4. اختر **إرسال رسالة تجريبية**. يظهر الرد تحت **ما أرسلناه**.

## ماذا ترسلون؟

| `type` | متى | يحتوي `data` على |
|---|---|---|
| `progress.recorded` | عند إكمال محطة | `id`, `learner`, `land`, `stars`, `played_on` |
| `custom_activity.created` | عند إنشائك نشاطًا | النشاط مع أسئلته |
| `custom_activity.updated` | عند تغيير نشاط | النشاط مع أسئلته |
| `custom_activity.deleted` | عند حذف نشاط | `id` |
| `assignment.created` | عند تكليف صف برحلة | `id`, `classroom_id`, `quest_id`, `quest_title`, `due_on`, `created_at` |
| `assignment.deleted` | عند إزالة واجب | `id` |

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

`learner` هو المعرّف نفسه الذي تعطيك إياه واجهة API. ولا يأتي معه اسم أبدًا.

## تحقق من أنها جاءت منا

يستطيع أي شخص أن يرسل إلى عنوان عام، فتحقق من التوقيع قبل أن تقرأ الرسالة. نتبع معيار [Standard Webhooks](https://www.standardwebhooks.com)، وله مكتبات جاهزة.

في Node:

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

في Python:

```python
import os
from standardwebhooks import Webhook

webhook = Webhook(os.environ["LEARNQUEST_WEBHOOK_SECRET"])
message = webhook.verify(raw_body, headers)
```

من دون مكتبة، خذ المفتاح السري بعد `whsec_` وفك ترميزه من base64. استخدمه لحساب HMAC-SHA256 للنص `id.timestamp.body`، ورمّز الناتج بـ base64، وقارنه بالجزء الذي بعد `v1,` في `webhook-signature`. وارفض الرسالة إذا كان فرق الطابع الزمني أكثر من خمس دقائق.

## أجب بسرعة

أرسل أي حالة `2xx` خلال عشر ثوانٍ، وأنجز العمل البطيء بعد ذلك. قد تصل الرسالة نفسها مرتين، فتذكّر كل `webhook-id` وتجاوز ما عالجته من قبل.

## ماذا لو كان عنواني متوقفًا؟

نحاول ثماني مرات: فورًا، ثم بعد 5 ثوانٍ، و5 دقائق، و30 دقيقة، وساعتين، و5 ساعات، و10 ساعات، ثم 10 ساعات أخرى.

بعد خمسة أيام بلا رد ناجح واحد، نتوقف عن الإرسال إلى ذلك العنوان ونرسل إليك بريدًا إلكترونيًا. والعنوان الذي يرد بـ `410 Gone` يتوقف فورًا. وحين يعمل عنوانك من جديد، اختر **استئناف الإرسال** بجانب العنوان، و**إعادة إرسالها** بجانب أي رسالة فاتتك.
