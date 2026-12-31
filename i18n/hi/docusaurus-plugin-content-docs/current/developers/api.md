---
id: api
title: "LearnQuest API इस्तेमाल करें"
sidebar_label: "API"
description: "एक्सेस कुंजी बनाएँ, खोज-यात्राएँ और पूरे हुए पड़ाव पढ़ें, और LearnQuest API से क्विज़ बनाएँ। पेज, सीमाएँ और गलतियाँ उदाहरणों के साथ समझाई गई हैं।"
---

# LearnQuest API इस्तेमाल करें

API आपका नक्शा पढ़ता है और गतिविधियाँ बनाता है, सादे HTTPS और JSON पर। हर पता इससे शुरू होता है:

```text
https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1
```

## कुंजी बनाएँ

1. [कनेक्शन, कुंजियाँ](https://learnqai.aoneahsan.com/settings/developers?tab=keys) खोलें और **कुंजी बनाएँ** चुनें।
2. उसे उस चीज़ का नाम दें जो उसे इस्तेमाल करेगी।
3. वह क्या-क्या कर सकती है, उस पर निशान लगाएँ, और चुनें कि कब समाप्त हो: 30, 90 या 365 दिन। बिना आखिरी तारीख के सिर्फ़ वही कुंजी हो सकती है जो कुछ बदल नहीं सकती।
4. उसे कॉपी करें। वह `lq_pat_` से शुरू होती है।

उसे वेब पेजों और सार्वजनिक कोड से बाहर रखें। जिसके पास कुंजी है, वह सब कर सकता है जिस पर आपने निशान लगाया।

## आपका पहला अनुरोध

```bash
export LEARNQUEST_KEY="lq_pat_..."

curl "https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1/quests?land.eq=science&limit=5" \
  -H "Authorization: Bearer $LEARNQUEST_KEY"
```

`GET /token` बताता है कि आपने कौन सी कुंजी भेजी और वह क्या कर सकती है। जब कुछ मना कर दिया जाए, तो पहले यही आज़माएँ।

## क्या-क्या पढ़ा और बदला जा सकता है?

| पता | पढ़ना | बनाना | बदलना | हटाना | अनुमति |
|---|---|---|---|---|---|
| `/quests` | हाँ | | | | `quests:read` |
| `/activities` | हाँ | | | | `quests:read` |
| `/custom_activities` | हाँ | हाँ | हाँ | हाँ | `custom_activities:read`, `:write`, `:delete` |
| `/assignments` | हाँ | हाँ | | हाँ | `assignments:read`, `:write`, `:delete` |
| `/progress` | हाँ | | | | `progress:read` |

एक रिकॉर्ड पढ़ने के लिए id जोड़ें: `/progress/{id}`। नक्शे की गतिविधियाँ अपने जवाबों के बिना आती हैं।

OpenAPI 3.1 पढ़ने वाले टूल [पूरा विवरण](https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1/openapi.json) लोड कर सकते हैं। उसके लिए कुंजी नहीं चाहिए।

## छाँटें, क्रम दें और पन्ना पलटें

फ़िल्टर यानी एक फ़ील्ड, एक बिंदु और एक तुलना: `land.eq=words`, `played_on.gte=2026-12-01`, `due_on.lte=2027-01-31`। इलाके हैं `numbers`, `words`, `science`, `art` और `code`।

एक पेज में 20 रिकॉर्ड होते हैं, जब तक आप 50 तक का कोई और `limit` न माँगें। और रिकॉर्ड हों, तो जवाब में एक कर्सर आता है। उसे उन्हीं फ़िल्टर के साथ `cursor` के रूप में वापस भेजें:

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

आखिरी पेज पर `next_cursor` का मान `null` होता है।

## क्विज़ बनाएँ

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

एक क्विज़ में 1 से 20 सवाल होते हैं, हर एक के 2 से 6 जवाब। `answer` सही जवाब की जगह है, गिनती 0 से।

जब तक आप उसे LearnQuest में मंज़ूर न करें, वह मसौदा ही रहता है। API से बदलने पर वह फिर मसौदा बन जाता है, इसलिए कोई बच्चा ऐसा सवाल नहीं देखता जो आपने पढ़ा न हो।

`Idempotency-Key` वैकल्पिक है। अगर आपके अनुरोध का समय खत्म हो जाए, तो 24 घंटे के अंदर उसी कुंजी के साथ फिर भेजें, और आपको पहली क्विज़ वापस मिलेगी, दूसरी नहीं।

## सीमाएँ

एक कुंजी एक मिनट में 120 अनुरोध कर सकती है। दिन भर की संख्या आपका प्लान तय करता है। हर जवाब `ratelimit-limit`, `ratelimit-remaining` और `ratelimit-reset` में बताता है कि आप कहाँ तक पहुँचे, आखिरी वाला सेकंड में। `429` के बाद `retry-after` में लिखे सेकंड तक रुकें।

## जब कुछ गड़बड़ हो

```json
{
  "error": {
    "code": "scope_required",
    "message": "...",
    "correlation_id": "req_4f1c2a9be07d5e63"
  }
}
```

| स्टेटस | `code` | क्या करें |
|---|---|---|
| 400 | `invalid_request` | `message` पढ़ें। कोई फ़ील्ड छूट गया है या उसमें ऐसा मान है जो हम नहीं ले सकते। |
| 401 | `invalid_token` | कुंजी गलत है, समाप्त हो गई है या बंद कर दी गई है। |
| 403 | `scope_required` | उस अनुमति पर निशान लगाकर नई कुंजी बनाएँ। कुंजी को बाद में कोई अनुमति नहीं मिलती। |
| 403 | `plan_limit` | आपके प्लान की जगह भर गई है। |
| 404 | `not_found` | वह मौजूद नहीं है, या आपका नहीं है। |
| 409 | `conflict` | वह पहले से मौजूद है, या LearnQuest के किसी नियम ने मना किया। कौन सी बात है, यह `message` बताता है। |
| 413 | `payload_too_large` | 64 KB से कम भेजें। |
| 429 | `rate_limited` | रुकें, फिर कोशिश करें। |
| 500 | `internal` | गड़बड़ हमारी ओर है। हमें `correlation_id` भेजें। |

## कुंजी बदलें

**बदलें** आपको नई कुंजी देता है और पुरानी को 24 घंटे चलने देता है। **बंद करें** कुंजी को तुरंत रोक देता है।

साइन इन करने के बाद दस मिनट तक आप कुंजी को फिर देख सकते हैं। दो चरणों वाला साइन इन चालू हो, तो हम हर बार नया कोड माँगते हैं।
