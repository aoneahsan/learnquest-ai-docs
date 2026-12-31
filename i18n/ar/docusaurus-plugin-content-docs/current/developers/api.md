---
id: api
title: "استخدام واجهة LearnQuest API"
sidebar_label: "واجهة API"
description: "أنشئ مفتاح وصول، واقرأ الرحلات والمحطات المكتملة، وأنشئ اختبارًا بواجهة LearnQuest API. الصفحات والحدود والأخطاء مشروحة بأمثلة."
---

# استخدام واجهة LearnQuest API

تقرأ واجهة API خريطتك وتنشئ الأنشطة عبر HTTPS وJSON العاديين. ويبدأ كل عنوان بما يلي:

```text
https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1
```

## إنشاء مفتاح

1. افتح [الاتصالات، المفاتيح](https://learnqai.aoneahsan.com/settings/developers?tab=keys) واختر **إنشاء مفتاح**.
2. سمِّه باسم الشيء الذي سيستخدمه.
3. حدّد ما يُسمح له به، واختر متى ينتهي: 30 أو 90 أو 365 يومًا. والمفتاح الوحيد الذي يمكن أن يكون بلا تاريخ انتهاء هو الذي لا يستطيع تغيير أي شيء.
4. انسخه. يبدأ بـ `lq_pat_`.

أبقه خارج صفحات الويب والشيفرة العامة. فمن يملك المفتاح يستطيع فعل ما حدّدته له.

## طلبك الأول

```bash
export LEARNQUEST_KEY="lq_pat_..."

curl "https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1/quests?land.eq=science&limit=5" \
  -H "Authorization: Bearer $LEARNQUEST_KEY"
```

يخبرك `GET /token` بالمفتاح الذي أرسلته وما يُسمح له به. وهو أول طلب مناسب حين يُرفض شيء ما.

## ماذا يمكنني أن أقرأ وأغيّر؟

| العنوان | القراءة | الإنشاء | التغيير | الحذف | الإذن |
|---|---|---|---|---|---|
| `/quests` | نعم | | | | `quests:read` |
| `/activities` | نعم | | | | `quests:read` |
| `/custom_activities` | نعم | نعم | نعم | نعم | `custom_activities:read`, `:write`, `:delete` |
| `/assignments` | نعم | نعم | | نعم | `assignments:read`, `:write`, `:delete` |
| `/progress` | نعم | | | | `progress:read` |

أضف معرّفًا لقراءة سجل واحد: `/progress/{id}`. وتأتي أنشطة الخريطة من دون أجوبتها.

تستطيع الأدوات التي تقرأ OpenAPI 3.1 تحميل [الوصف الكامل](https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1/openapi.json). ولا يحتاج إلى مفتاح.

## التصفية والترتيب والانتقال بين الصفحات

يتكوّن عامل التصفية من حقل ونقطة ومقارنة: `land.eq=words` و`played_on.gte=2026-12-01` و`due_on.lte=2027-01-31`. والأراضي هي `numbers` و`words` و`science` و`art` و`code`.

تضم الصفحة 20 سجلًا ما لم تطلب قيمة أخرى في `limit`، حتى 50. وحين يوجد المزيد، يحمل الرد مؤشرًا. أعده في `cursor` مع عوامل التصفية نفسها:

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

تكون قيمة `next_cursor` هي `null` في الصفحة الأخيرة.

## إنشاء اختبار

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

في الاختبار من 1 إلى 20 سؤالًا، ولكل سؤال من 2 إلى 6 أجوبة. و`answer` هو موضع الجواب الصحيح، بدءًا من 0.

يبقى مسودة إلى أن توافق عليه في LearnQuest. وتغييره عبر واجهة API يعيده مسودة، فلا يصادف أي طفل سؤالًا لم تقرأه.

استخدام `Idempotency-Key` اختياري. إن انتهت مهلة طلبك، فأرسله مرة أخرى بالمفتاح نفسه خلال 24 ساعة، فتحصل على الاختبار الأول من جديد، لا على اختبار ثانٍ.

## الحدود

يستطيع المفتاح الواحد إرسال 120 طلبًا في الدقيقة. وتحدد خطتك عدد طلبات اليوم. ويخبرك كل رد أين وصلت في `ratelimit-limit` و`ratelimit-remaining` و`ratelimit-reset`، والأخير بالثواني. وبعد رد `429`، انتظر عدد الثواني المذكور في `retry-after`.

## حين يحدث خطأ

```json
{
  "error": {
    "code": "scope_required",
    "message": "...",
    "correlation_id": "req_4f1c2a9be07d5e63"
  }
}
```

| الحالة | `code` | ماذا تفعل |
|---|---|---|
| 400 | `invalid_request` | اقرأ `message`. هناك حقل ناقص أو قيمة لا نستطيع قبولها. |
| 401 | `invalid_token` | المفتاح خاطئ أو منتهٍ أو تم إيقافه. |
| 403 | `scope_required` | أنشئ مفتاحًا مع تحديد ذلك الإذن. لا يكتسب المفتاح إذنًا بعد إنشائه أبدًا. |
| 403 | `plan_limit` | استُنفد ما تتيحه خطتك. |
| 404 | `not_found` | غير موجود، أو ليس لك. |
| 409 | `conflict` | موجود من قبل، أو رفضته قاعدة في LearnQuest. ويخبرك `message` بالسبب. |
| 413 | `payload_too_large` | أرسل أقل من 64 KB. |
| 429 | `rate_limited` | انتظر، ثم حاول مرة أخرى. |
| 500 | `internal` | المشكلة من جانبنا. أرسل إلينا `correlation_id`. |

## استبدال مفتاح

يعطيك **استبدال** مفتاحًا جديدًا ويُبقي القديم يعمل مدة 24 ساعة. أما **إيقاف** فيوقف المفتاح فورًا.

يمكنك رؤية المفتاح مرة أخرى خلال عشر دقائق من تسجيل دخولك. وحين يكون تسجيل الدخول بخطوتين مفعّلًا، نطلب رمزًا جديدًا في كل مرة.
