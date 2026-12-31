---
id: webhooks
title: "Как получать вебхуки LearnQuest"
sidebar_label: "Вебхуки"
description: "Получайте подписанное сообщение, когда ребёнок проходит остановку или задано задание. Проверьте, что оно правда от LearnQuest, и узнайте, когда мы отправляем его снова."
---

# Как получать вебхуки LearnQuest

Вебхук — это сообщение, которое мы отправляем на ваш веб-адрес в тот же момент, когда что-то произошло. Вашему скрипту не нужно всё время спрашивать.

## Добавить адрес

1. Откройте [«Подключения», «Вебхуки»](https://learnqai.aoneahsan.com/settings/developers?tab=webhooks) и выберите **Добавить адрес**.
2. Укажите общедоступный адрес, который начинается с `https://`. Частные сети и перенаправления не принимаются.
3. Отметьте, о чём хотите узнавать, потом скопируйте секрет. Он начинается с `whsec_`.
4. Выберите **Отправить проверку**. Ответ появится в списке **Что мы отправили**.

## Что вы отправляете?

| `type` | Когда | Что содержит `data` |
|---|---|---|
| `progress.recorded` | Пройдена остановка | `id`, `learner`, `land`, `stars`, `played_on` |
| `custom_activity.created` | Вы создали задание | Задание с его вопросами |
| `custom_activity.updated` | Задание изменено | Задание с его вопросами |
| `custom_activity.deleted` | Задание удалено | `id` |
| `assignment.created` | Классу назначен поход | `id`, `classroom_id`, `quest_id`, `quest_title`, `due_on`, `created_at` |
| `assignment.deleted` | Задание снято с класса | `id` |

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

`learner` — это тот же id, который даёт вам API. Имени рядом с ним никогда нет.

## Проверьте, что сообщение от нас

Отправить что-нибудь на общедоступный адрес может кто угодно, поэтому проверяйте подпись, прежде чем читать сообщение. Мы следуем [Standard Webhooks](https://www.standardwebhooks.com), там есть готовые библиотеки.

На Node:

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

На Python:

```python
import os
from standardwebhooks import Webhook

webhook = Webhook(os.environ["LEARNQUEST_WEBHOOK_SECRET"])
message = webhook.verify(raw_body, headers)
```

Без библиотеки возьмите секрет после `whsec_` и декодируйте его из base64. С его помощью посчитайте HMAC-SHA256 от `id.timestamp.body`, закодируйте результат в base64 и сравните с частью после `v1,` в `webhook-signature`. Отклоните сообщение, если время в нём расходится больше чем на пять минут.

## Отвечайте быстро

Верните любой статус `2xx` в течение десяти секунд, а долгую работу делайте потом. Одно и то же сообщение может прийти дважды, поэтому запоминайте каждый `webhook-id` и пропускайте тот, который уже обработан.

## А если мой адрес не работает?

Мы пробуем восемь раз: сразу, потом через 5 секунд, 5 минут, 30 минут, 2 часа, 5 часов, 10 часов и ещё через 10 часов.

Если за пять дней не было ни одного удачного ответа, мы перестаём отправлять туда данные и пишем вам на почту. Адрес, который отвечает `410 Gone`, отключается сразу. Когда ваш снова заработает, выберите **Возобновить отправку** рядом с адресом и **Отправить ещё раз** рядом с каждым пропущенным сообщением.
