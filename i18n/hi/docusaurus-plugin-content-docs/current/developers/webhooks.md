---
id: webhooks
title: "LearnQuest के वेबहुक पाएँ"
sidebar_label: "वेबहुक"
description: "बच्चा कोई पड़ाव पूरा करे या असाइनमेंट दिया जाए, तो हस्ताक्षर वाला एक संदेश पाएँ। जाँचें कि वह सचमुच LearnQuest से आया, और देखें कि हम उसे दोबारा कब भेजते हैं।"
---

# LearnQuest के वेबहुक पाएँ

वेबहुक एक संदेश है जो कुछ होते ही हम आपके वेब पते पर भेजते हैं। आपकी स्क्रिप्ट को बार-बार पूछना नहीं पड़ता।

## पता जोड़ें

1. [कनेक्शन, वेबहुक](https://learnqai.aoneahsan.com/settings/developers?tab=webhooks) खोलें और **पता जोड़ें** चुनें।
2. हमें ऐसा सार्वजनिक पता दें जो `https://` से शुरू हो। निजी नेटवर्क और रीडायरेक्ट स्वीकार नहीं किए जाते।
3. जिनके बारे में जानना है उन पर निशान लगाएँ, फिर गुप्त कुंजी कॉपी करें। वह `whsec_` से शुरू होती है।
4. **परीक्षण भेजें** चुनें। जवाब **हमने क्या भेजा** के नीचे दिखता है।

## आप क्या-क्या भेजते हैं?

| `type` | कब | `data` में होता है |
|---|---|---|
| `progress.recorded` | कोई पड़ाव पूरा होता है | `id`, `learner`, `land`, `stars`, `played_on` |
| `custom_activity.created` | आप कोई गतिविधि बनाते हैं | गतिविधि, अपने सवालों के साथ |
| `custom_activity.updated` | कोई गतिविधि बदलती है | गतिविधि, अपने सवालों के साथ |
| `custom_activity.deleted` | कोई गतिविधि हटाई जाती है | `id` |
| `assignment.created` | किसी कक्षा को खोज-यात्रा दी जाती है | `id`, `classroom_id`, `quest_id`, `quest_title`, `due_on`, `created_at` |
| `assignment.deleted` | कोई असाइनमेंट हटाया जाता है | `id` |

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

`learner` वही id है जो API देता है। इसके साथ नाम कभी नहीं आता।

## जाँचें कि यह हमसे आया

सार्वजनिक पते पर कोई भी कुछ भेज सकता है, इसलिए संदेश पढ़ने से पहले हस्ताक्षर जाँचें। हम [Standard Webhooks](https://www.standardwebhooks.com) पर चलते हैं, जिसकी बनी-बनाई लाइब्रेरी मिलती हैं।

Node में:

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

Python में:

```python
import os
from standardwebhooks import Webhook

webhook = Webhook(os.environ["LEARNQUEST_WEBHOOK_SECRET"])
message = webhook.verify(raw_body, headers)
```

लाइब्रेरी के बिना, `whsec_` के बाद की गुप्त कुंजी लें और उसे base64 से डिकोड करें। उससे `id.timestamp.body` का HMAC-SHA256 बनाएँ, उसे base64 में बदलें, और `webhook-signature` में `v1,` के बाद वाले हिस्से से मिलाएँ। अगर समय पाँच मिनट से ज़्यादा अलग हो, तो संदेश लौटा दें।

## जल्दी जवाब दें

दस सेकंड के अंदर कोई भी `2xx` स्टेटस भेजें और धीमा काम उसके बाद करें। एक ही संदेश दो बार आ सकता है, इसलिए हर `webhook-id` याद रखें और जो सँभाल चुके हैं उसे छोड़ दें।

## अगर मेरा पता बंद हो तो?

हम आठ बार कोशिश करते हैं: तुरंत, फिर 5 सेकंड, 5 मिनट, 30 मिनट, 2 घंटे, 5 घंटे, 10 घंटे और फिर 10 घंटे बाद।

पाँच दिन तक एक भी सही जवाब न मिले, तो हम वहाँ भेजना बंद कर देते हैं और आपको ईमेल करते हैं। जो पता `410 Gone` जवाब दे, उसे तुरंत रोक दिया जाता है। आपका पता फिर चलने लगे, तो उसके पास **फिर भेजना शुरू करें** चुनें, और छूटे हुए हर संदेश के पास **फिर भेजें**।
