---
id: api
title: "Utiliser l’API LearnQuest"
sidebar_label: "L’API"
description: "Créez une clé d’accès, lisez des quêtes et des étapes terminées, et créez un quiz avec l’API LearnQuest. Pages, limites et erreurs, expliquées avec des exemples."
---

# Utiliser l’API LearnQuest

L’API lit votre carte et crée des activités en simple HTTPS et JSON. Toutes les adresses commencent par :

```text
https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1
```

## Créer une clé

1. Ouvrez [Connexions, Clés](https://learnqai.aoneahsan.com/settings/developers?tab=keys) et choisissez **Créer une clé**.
2. Donnez-lui le nom de ce qui va s’en servir.
3. Cochez ce qu’elle peut faire, et choisissez quand elle expire : 30, 90 ou 365 jours. Seule une clé qui ne peut rien modifier peut ne pas avoir de date de fin.
4. Copiez-la. Elle commence par `lq_pat_`.

Ne la mettez ni dans une page web ni dans du code public. Quiconque a la clé peut faire ce que vous avez coché.

## Votre première requête

```bash
export LEARNQUEST_KEY="lq_pat_..."

curl "https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1/quests?land.eq=science&limit=5" \
  -H "Authorization: Bearer $LEARNQUEST_KEY"
```

`GET /token` vous dit quelle clé vous avez envoyée et ce qu’elle peut faire. C’est un bon premier appel quand quelque chose est refusé.

## Que puis-je lire et modifier ?

| Adresse | Lire | Créer | Modifier | Supprimer | Autorisation |
|---|---|---|---|---|---|
| `/quests` | oui | | | | `quests:read` |
| `/activities` | oui | | | | `quests:read` |
| `/custom_activities` | oui | oui | oui | oui | `custom_activities:read`, `:write`, `:delete` |
| `/assignments` | oui | oui | | oui | `assignments:read`, `:write`, `:delete` |
| `/progress` | oui | | | | `progress:read` |

Ajoutez un identifiant pour lire un seul élément : `/progress/{id}`. Les activités de la carte arrivent sans leurs réponses.

Les outils qui lisent OpenAPI 3.1 peuvent charger [la description complète](https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1/openapi.json). Elle ne demande aucune clé.

## Filtrer, trier et tourner la page

Un filtre, c’est un champ, un point et une comparaison : `land.eq=words`, `played_on.gte=2026-12-01`, `due_on.lte=2027-01-31`. Les contrées sont `numbers`, `words`, `science`, `art` et `code`.

Une page contient 20 éléments, sauf si vous demandez une autre `limit`, jusqu’à 50. Quand il y en a d’autres, la réponse contient un curseur. Renvoyez-le dans `cursor`, avec les mêmes filtres :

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

`next_cursor` vaut `null` à la dernière page.

## Créer un quiz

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

Un quiz contient de 1 à 20 questions, avec 2 à 6 réponses chacune. `answer` est la place de la bonne, comptée à partir de 0.

Il reste un brouillon jusqu’à ce que vous l’approuviez dans LearnQuest. En modifier un par l’API en refait un brouillon : aucun enfant ne rencontre donc une question que vous n’avez pas lue.

L’en-tête `Idempotency-Key` est facultatif. Si votre requête expire, renvoyez-la avec la même clé dans les 24 heures : vous récupérez le premier quiz, pas un second.

## Limites

Une clé peut faire 120 requêtes par minute. Votre formule fixe le nombre par jour. Chaque réponse dit où vous en êtes dans `ratelimit-limit`, `ratelimit-remaining` et `ratelimit-reset`, qui compte en secondes. Après un `429`, attendez le nombre de secondes indiqué dans `retry-after`.

## Quand quelque chose ne va pas

```json
{
  "error": {
    "code": "scope_required",
    "message": "...",
    "correlation_id": "req_4f1c2a9be07d5e63"
  }
}
```

| Statut | `code` | Que faire |
|---|---|---|
| 400 | `invalid_request` | Lisez `message`. Un champ manque ou contient une valeur que nous ne pouvons pas accepter. |
| 401 | `invalid_token` | La clé est fausse, expirée ou désactivée. |
| 403 | `scope_required` | Créez une clé avec cette autorisation cochée. Une clé n’en gagne jamais une par la suite. |
| 403 | `plan_limit` | La limite de votre formule est atteinte. |
| 404 | `not_found` | Cela n’existe pas, ou n’est pas à vous. |
| 409 | `conflict` | Cela existe déjà, ou une règle de LearnQuest a dit non. `message` précise laquelle. |
| 413 | `payload_too_large` | Envoyez moins de 64 Ko. |
| 429 | `rate_limited` | Attendez, puis réessayez. |
| 500 | `internal` | C’est de notre côté. Envoyez-nous le `correlation_id`. |

## Remplacer une clé

**Remplacer** vous donne une nouvelle clé et laisse l’ancienne fonctionner 24 heures. **Désactiver** arrête une clé tout de suite.

Vous pouvez revoir une clé pendant dix minutes après votre connexion. Avec la connexion en deux étapes, nous demandons un nouveau code à chaque fois.
