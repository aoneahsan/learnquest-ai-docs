---
id: api
title: Use the LearnQuest API
sidebar_label: The API
description: "Make an access key, read quests and finished stops, and make a quiz with the LearnQuest API. Pages, limits and errors are explained with examples."
---

# Use the LearnQuest API

The API reads your map and makes activities over plain HTTPS and JSON. Every address starts with:

```text
https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1
```

## Make a key

1. Open [Connections, Keys](https://learnqai.aoneahsan.com/settings/developers?tab=keys) and choose **Make a key**.
2. Name it after the thing that will use it.
3. Tick what it may do, and pick when it ends: 30, 90 or 365 days. Only a key that can't change anything may have no end date.
4. Copy it. It starts with `lq_pat_`.

Keep it out of web pages and public code. Whoever has the key can do what you ticked.

## Your first request

```bash
export LEARNQUEST_KEY="lq_pat_..."

curl "https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1/quests?land.eq=science&limit=5" \
  -H "Authorization: Bearer $LEARNQUEST_KEY"
```

`GET /token` tells you which key you sent and what it may do. It's a good first call when something is refused.

## What can I read and change?

| Address | Read | Make | Change | Delete | Permission |
|---|---|---|---|---|---|
| `/quests` | yes | | | | `quests:read` |
| `/activities` | yes | | | | `quests:read` |
| `/custom_activities` | yes | yes | yes | yes | `custom_activities:read`, `:write`, `:delete` |
| `/assignments` | yes | yes | | yes | `assignments:read`, `:write`, `:delete` |
| `/progress` | yes | | | | `progress:read` |

Add an id to read one record: `/progress/{id}`. Activities on the map come without their answers.

Tools that read OpenAPI 3.1 can load [the full description](https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1/openapi.json). It needs no key.

## Filter, sort and turn the page

A filter is a field, a dot and a comparison: `land.eq=words`, `played_on.gte=2026-12-01`, `due_on.lte=2027-01-31`. The lands are `numbers`, `words`, `science`, `art` and `code`.

A page holds 20 records unless you ask for another `limit`, up to 50. When there are more, the answer carries a cursor. Send it back as `cursor`, with the same filters:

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

`next_cursor` is `null` on the last page.

## Make a quiz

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

A quiz has 1 to 20 questions with 2 to 6 answers each. `answer` is the place of the right one, counted from 0.

It stays a draft until you approve it in LearnQuest. Changing one through the API makes it a draft again, so no child meets a question you haven't read.

The `Idempotency-Key` is optional. If your request times out, send it again with the same key within 24 hours and you get the first quiz back, not a second one.

## Limits

One key can make 120 requests a minute. Your plan sets the number for the day. Each answer says where you are in `ratelimit-limit`, `ratelimit-remaining` and `ratelimit-reset`, which counts in seconds. After a `429`, wait for the seconds in `retry-after`.

## When something goes wrong

```json
{
  "error": {
    "code": "scope_required",
    "message": "...",
    "correlation_id": "req_4f1c2a9be07d5e63"
  }
}
```

| Status | `code` | What to do |
|---|---|---|
| 400 | `invalid_request` | Read `message`. A field is missing or has a value we can't take. |
| 401 | `invalid_token` | The key is wrong, ended or was turned off. |
| 403 | `scope_required` | Make a key with that permission ticked. A key never gains one later. |
| 403 | `plan_limit` | Your plan's room is used up. |
| 404 | `not_found` | It doesn't exist, or it isn't yours. |
| 409 | `conflict` | It's already there, or a LearnQuest rule said no. `message` says which. |
| 413 | `payload_too_large` | Send less than 64 KB. |
| 429 | `rate_limited` | Wait, then try again. |
| 500 | `internal` | Our side. Send us the `correlation_id`. |

## Replace a key

**Replace** gives you a new key and keeps the old one working for 24 hours. **Turn off** stops a key at once.

You can see a key again for ten minutes after you sign in. With two-step sign-in on, we ask for a fresh code each time.
