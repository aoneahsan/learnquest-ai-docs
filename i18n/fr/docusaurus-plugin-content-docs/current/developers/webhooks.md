---
id: webhooks
title: "Recevoir les webhooks LearnQuest"
sidebar_label: "Webhooks"
description: "Recevez un message signé quand un enfant termine une étape ou qu’un devoir est donné. Vérifiez qu’il vient bien de LearnQuest, et voyez quand nous le renvoyons."
---

# Recevoir les webhooks LearnQuest

Un webhook est un message que nous envoyons à votre adresse web au moment où quelque chose se passe. Votre script n’a pas besoin de demander sans cesse.

## Ajouter une adresse

1. Ouvrez [Connexions, Webhooks](https://learnqai.aoneahsan.com/settings/developers?tab=webhooks) et choisissez **Ajouter une adresse**.
2. Donnez-nous une adresse publique qui commence par `https://`. Les réseaux privés et les redirections sont refusés.
3. Cochez ce dont vous voulez être averti, puis copiez le secret. Il commence par `whsec_`.
4. Choisissez **Envoyer un test**. La réponse apparaît sous **Ce que nous avons envoyé**.

## Qu’envoyez-vous ?

| `type` | Quand | `data` contient |
|---|---|---|
| `progress.recorded` | Une étape est terminée | `id`, `learner`, `land`, `stars`, `played_on` |
| `custom_activity.created` | Vous créez une activité | L’activité, avec ses questions |
| `custom_activity.updated` | Une activité est modifiée | L’activité, avec ses questions |
| `custom_activity.deleted` | Une activité est supprimée | `id` |
| `assignment.created` | Une quête est donnée à une classe | `id`, `classroom_id`, `quest_id`, `quest_title`, `due_on`, `created_at` |
| `assignment.deleted` | Un devoir est retiré | `id` |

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

`learner` est le même identifiant que celui donné par l’API. Il n’est jamais accompagné d’un nom.

## Vérifier que le message vient de nous

Tout le monde peut écrire à une adresse publique : vérifiez donc la signature avant de lire le message. Nous suivons [Standard Webhooks](https://www.standardwebhooks.com), qui propose des bibliothèques toutes prêtes.

En Node :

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

En Python :

```python
import os
from standardwebhooks import Webhook

webhook = Webhook(os.environ["LEARNQUEST_WEBHOOK_SECRET"])
message = webhook.verify(raw_body, headers)
```

Sans bibliothèque, prenez le secret après `whsec_` et décodez-le depuis le base64. Servez-vous-en pour calculer un HMAC-SHA256 de `id.timestamp.body`, encodez le résultat en base64 et comparez-le à la partie qui suit `v1,` dans `webhook-signature`. Refusez le message si l’horodatage a plus de cinq minutes d’écart.

## Répondre vite

Renvoyez n’importe quel statut `2xx` dans les dix secondes et faites le travail lent ensuite. Le même message peut arriver deux fois : retenez donc chaque `webhook-id` et ignorez ceux que vous avez déjà traités.

## Et si mon adresse est en panne ?

Nous essayons huit fois : tout de suite, puis après 5 secondes, 5 minutes, 30 minutes, 2 heures, 5 heures, 10 heures et encore 10 heures.

Après cinq jours sans une seule bonne réponse, nous arrêtons les envois à cette adresse et nous vous écrivons. Une adresse qui répond `410 Gone` est arrêtée aussitôt. Quand la vôtre remarche, choisissez **Reprendre l’envoi** à côté de l’adresse, et **Renvoyer** à côté de chaque message manqué.
