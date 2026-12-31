---
id: api
title: "Как пользоваться API LearnQuest"
sidebar_label: "API"
description: "Создайте ключ доступа, читайте походы и пройденные остановки и составьте тест через API LearnQuest. Страницы, лимиты и ошибки объяснены на примерах."
---

# Как пользоваться API LearnQuest

API читает вашу карту и создаёт задания через обычные HTTPS и JSON. Каждый адрес начинается так:

```text
https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1
```

## Создать ключ

1. Откройте [«Подключения», «Ключи»](https://learnqai.aoneahsan.com/settings/developers?tab=keys) и выберите **Создать ключ**.
2. Назовите его по тому, что будет им пользоваться.
3. Отметьте, что ему разрешено, и выберите, когда он закончится: через 30, 90 или 365 дней. Без даты окончания может быть только ключ, который ничего не меняет.
4. Скопируйте его. Он начинается с `lq_pat_`.

Не помещайте его на веб-страницы и в открытый код. Тот, у кого есть ключ, может делать всё, что вы отметили.

## Первый запрос

```bash
export LEARNQUEST_KEY="lq_pat_..."

curl "https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1/quests?land.eq=science&limit=5" \
  -H "Authorization: Bearer $LEARNQUEST_KEY"
```

`GET /token` показывает, какой ключ вы отправили и что ему разрешено. С этого вызова хорошо начинать, когда в чём-то отказано.

## Что можно читать и менять?

| Адрес | Читать | Создавать | Изменять | Удалять | Разрешение |
|---|---|---|---|---|---|
| `/quests` | да | | | | `quests:read` |
| `/activities` | да | | | | `quests:read` |
| `/custom_activities` | да | да | да | да | `custom_activities:read`, `:write`, `:delete` |
| `/assignments` | да | да | | да | `assignments:read`, `:write`, `:delete` |
| `/progress` | да | | | | `progress:read` |

Чтобы прочитать одну запись, добавьте её id: `/progress/{id}`. Задания на карте приходят без ответов.

Инструменты, которые читают OpenAPI 3.1, могут загрузить [полное описание](https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1/openapi.json). Ключ для него не нужен.

## Фильтры, порядок и страницы

Фильтр — это поле, точка и сравнение: `land.eq=words`, `played_on.gte=2026-12-01`, `due_on.lte=2027-01-31`. Края: `numbers`, `words`, `science`, `art` и `code`.

На странице 20 записей, если вы не попросите другой `limit`, не больше 50. Когда записей больше, в ответе есть курсор. Отправьте его обратно как `cursor` с теми же фильтрами:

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

На последней странице `next_cursor` равен `null`.

## Как составить тест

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

В тесте от 1 до 20 вопросов, у каждого от 2 до 6 ответов. `answer` — это место правильного ответа, счёт идёт с 0.

Он остаётся черновиком, пока вы не одобрите его в LearnQuest. Если изменить тест через API, он снова станет черновиком, поэтому ребёнок не увидит вопроса, который вы не прочитали.

`Idempotency-Key` указывать необязательно. Если запрос не дождался ответа, отправьте его ещё раз с тем же ключом в течение 24 часов, и вы получите первый тест, а не второй такой же.

## Лимиты

Один ключ может сделать 120 запросов в минуту. Сколько запросов доступно в день, определяет ваш план. В каждом ответе видно, сколько вы израсходовали: `ratelimit-limit`, `ratelimit-remaining` и `ratelimit-reset`, который считает в секундах. После `429` подождите столько секунд, сколько указано в `retry-after`.

## Если что-то пошло не так

```json
{
  "error": {
    "code": "scope_required",
    "message": "...",
    "correlation_id": "req_4f1c2a9be07d5e63"
  }
}
```

| Статус | `code` | Что делать |
|---|---|---|
| 400 | `invalid_request` | Прочитайте `message`. Поля не хватает, или в нём значение, которое мы не можем принять. |
| 401 | `invalid_token` | Ключ неверный, закончился или отключён. |
| 403 | `scope_required` | Создайте ключ, где отмечено это разрешение. У готового ключа новые разрешения не появляются. |
| 403 | `plan_limit` | Место на вашем плане закончилось. |
| 404 | `not_found` | Этого не существует, или это не ваше. |
| 409 | `conflict` | Это уже есть, или так не разрешает правило LearnQuest. Что именно, сказано в `message`. |
| 413 | `payload_too_large` | Отправьте меньше 64 КБ. |
| 429 | `rate_limited` | Подождите и попробуйте ещё раз. |
| 500 | `internal` | Это на нашей стороне. Пришлите нам `correlation_id`. |

## Как заменить ключ

**Заменить** даёт вам новый ключ, а старый работает ещё 24 часа. **Отключить** останавливает ключ сразу.

Ключ можно посмотреть ещё раз в течение десяти минут после входа. Если включён вход в два шага, каждый раз мы просим свежий код.
