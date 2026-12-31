---
id: api
title: "LearnQuest API استعمال کریں"
sidebar_label: "The API"
description: "LearnQuest API سے رسائی کی کلید بنائیں، مہمات اور مکمل پڑاؤ پڑھیں، اور کوئز بنائیں۔ صفحے، حدیں اور خرابیاں مثالوں کے ساتھ سمجھائی گئی ہیں۔"
---

# LearnQuest API استعمال کریں

API سادہ HTTPS اور JSON پر آپ کا نقشہ پڑھتا اور سرگرمیاں بناتا ہے۔ ہر پتا یہاں سے شروع ہوتا ہے:

```text
https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1
```

## کلید بنائیں

1. [کنکشن، کلیدیں](https://learnqai.aoneahsan.com/settings/developers?tab=keys) کھولیں اور **کلید بنائیں** چنیں۔
2. اس کا نام اس چیز پر رکھیں جو اسے استعمال کرے گی۔
3. نشان لگائیں کہ یہ کیا کر سکتی ہے، اور چنیں کہ کب ختم ہو: 30، 90 یا 365 دن۔ آخری تاریخ کے بغیر صرف وہ کلید ہو سکتی ہے جو کچھ بدل نہ سکے۔
4. اسے کاپی کریں۔ یہ `lq_pat_` سے شروع ہوتی ہے۔

اسے ویب صفحات اور عوامی کوڈ سے دور رکھیں۔ کلید جس کے پاس ہو، وہ ہر وہ کام کر سکتا ہے جس پر آپ نے نشان لگایا۔

## آپ کی پہلی درخواست

```bash
export LEARNQUEST_KEY="lq_pat_..."

curl "https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1/quests?land.eq=science&limit=5" \
  -H "Authorization: Bearer $LEARNQUEST_KEY"
```

`GET /token` بتاتا ہے کہ آپ نے کون سی کلید بھیجی اور وہ کیا کر سکتی ہے۔ جب کوئی چیز رد ہو جائے تو سب سے پہلے یہی درخواست بھیج کر دیکھیں۔

## میں کیا پڑھ اور بدل سکتا ہوں؟

| پتا | پڑھنا | بنانا | بدلنا | حذف کرنا | اجازت |
|---|---|---|---|---|---|
| `/quests` | ہاں | | | | `quests:read` |
| `/activities` | ہاں | | | | `quests:read` |
| `/custom_activities` | ہاں | ہاں | ہاں | ہاں | `custom_activities:read`, `:write`, `:delete` |
| `/assignments` | ہاں | ہاں | | ہاں | `assignments:read`, `:write`, `:delete` |
| `/progress` | ہاں | | | | `progress:read` |

ایک ریکارڈ پڑھنے کے لیے آخر میں id لگائیں: `/progress/{id}`۔ نقشے کی سرگرمیاں اپنے جوابوں کے بغیر آتی ہیں۔

جو ٹولز OpenAPI 3.1 پڑھتے ہیں وہ [پوری تفصیل](https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1/openapi.json) لوڈ کر سکتے ہیں۔ اس کے لیے کلید نہیں چاہیے۔

## چھانٹیں، ترتیب دیں اور صفحہ پلٹیں

فلٹر میں ایک خانہ، ایک نقطہ اور ایک موازنہ ہوتا ہے: `land.eq=words`، `played_on.gte=2026-12-01`، `due_on.lte=2027-01-31`۔ علاقے یہ ہیں: `numbers`، `words`، `science`، `art` اور `code`۔

ایک صفحے میں 20 ریکارڈ ہوتے ہیں، جب تک آپ کوئی اور `limit` نہ مانگیں، زیادہ سے زیادہ 50۔ اور ریکارڈ باقی ہوں تو جواب کے ساتھ ایک cursor آتا ہے۔ اسے انہی فلٹروں کے ساتھ `cursor` کے طور پر واپس بھیجیں:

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

آخری صفحے پر `next_cursor` کی قدر `null` ہوتی ہے۔

## کوئز بنائیں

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

کوئز میں 1 سے 20 سوال ہوتے ہیں، ہر ایک کے 2 سے 6 جواب۔ `answer` صحیح جواب کی جگہ ہے، 0 سے گنی ہوئی۔

جب تک آپ LearnQuest میں منظور نہ کریں، یہ مسودہ ہی رہتا ہے۔ API سے کوئی تبدیلی کریں تو وہ پھر مسودہ بن جاتا ہے، تاکہ کسی بچے کے سامنے ایسا سوال نہ آئے جو آپ نے نہ پڑھا ہو۔

`Idempotency-Key` اختیاری ہے۔ اگر آپ کی درخواست کا وقت ختم ہو جائے تو 24 گھنٹے کے اندر اسی کلید کے ساتھ دوبارہ بھیجیں؛ آپ کو پہلا کوئز ہی واپس ملے گا، دوسرا نہیں بنے گا۔

## حدیں

ایک کلید ایک منٹ میں 120 درخواستیں بھیج سکتی ہے۔ دن بھر کی حد آپ کا پلان طے کرتا ہے۔ ہر جواب `ratelimit-limit`، `ratelimit-remaining` اور `ratelimit-reset` میں بتاتا ہے کہ آپ کہاں تک پہنچے؛ آخری والا سیکنڈوں میں گنتا ہے۔ `429` ملے تو اتنے سیکنڈ رکیں جتنے `retry-after` میں لکھے ہوں۔

## جب کچھ گڑبڑ ہو جائے

```json
{
  "error": {
    "code": "scope_required",
    "message": "...",
    "correlation_id": "req_4f1c2a9be07d5e63"
  }
}
```

| اسٹیٹس | `code` | کیا کریں |
|---|---|---|
| 400 | `invalid_request` | `message` پڑھیں۔ کوئی خانہ غائب ہے یا اس میں ایسی قدر ہے جو ہم نہیں لے سکتے۔ |
| 401 | `invalid_token` | کلید غلط ہے، ختم ہو چکی ہے یا بند کر دی گئی ہے۔ |
| 403 | `scope_required` | اس اجازت پر نشان لگا کر ایک نئی کلید بنائیں۔ بنی ہوئی کلید کو بعد میں کوئی اجازت نہیں ملتی۔ |
| 403 | `plan_limit` | آپ کے پلان کی گنجائش پوری ہو گئی ہے۔ |
| 404 | `not_found` | یہ موجود نہیں، یا آپ کا نہیں۔ |
| 409 | `conflict` | یہ پہلے سے موجود ہے، یا LearnQuest کے کسی اصول نے روک دیا۔ `message` بتاتا ہے کہ وجہ کون سی ہے۔ |
| 413 | `payload_too_large` | 64 KB سے کم بھیجیں۔ |
| 429 | `rate_limited` | رکیں، پھر دوبارہ کوشش کریں۔ |
| 500 | `internal` | خرابی ہماری طرف ہے۔ ہمیں `correlation_id` بھیجیں۔ |

## کلید بدلیں

**بدلیں** سے آپ کو نئی کلید ملتی ہے اور پرانی 24 گھنٹے مزید چلتی رہتی ہے۔ **بند کریں** سے کلید فوراً رک جاتی ہے۔

سائن ان کے بعد دس منٹ تک آپ کلید دوبارہ دیکھ سکتے ہیں۔ دو مرحلوں کا سائن ان چالو ہو تو ہم ہر بار نیا کوڈ مانگتے ہیں۔
