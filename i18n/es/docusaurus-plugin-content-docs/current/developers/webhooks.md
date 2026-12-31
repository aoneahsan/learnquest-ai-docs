---
id: webhooks
title: "Recibir webhooks de LearnQuest"
sidebar_label: "Webhooks"
description: "Recibe un mensaje firmado cuando un niño termina una parada o se asigna una tarea. Comprueba que viene de LearnQuest y mira cuándo lo reenviamos."
---

# Recibir webhooks de LearnQuest

Un webhook es un mensaje que enviamos a tu dirección web en el momento en que pasa algo. Tu script no tiene que preguntar a cada rato.

## Agregar una dirección

1. Abre [Conexiones, Webhooks](https://learnqai.aoneahsan.com/settings/developers?tab=webhooks) y elige **Agregar una dirección**.
2. Danos una dirección pública que empiece con `https://`. Las redes privadas y las redirecciones se rechazan.
3. Marca lo que quieres saber y copia el secreto. Empieza con `whsec_`.
4. Elige **Enviar una prueba**. La respuesta aparece en **Lo que enviamos**.

## ¿Qué envían ustedes?

| `type` | Cuándo | `data` contiene |
|---|---|---|
| `progress.recorded` | Se completa una parada | `id`, `learner`, `land`, `stars`, `played_on` |
| `custom_activity.created` | Creas una actividad | La actividad, con sus preguntas |
| `custom_activity.updated` | Cambia una actividad | La actividad, con sus preguntas |
| `custom_activity.deleted` | Se elimina una actividad | `id` |
| `assignment.created` | Se asigna una misión a una clase | `id`, `classroom_id`, `quest_id`, `quest_title`, `due_on`, `created_at` |
| `assignment.deleted` | Se quita una tarea | `id` |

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

`learner` es el mismo id que te da la API. Nunca viene con un nombre.

## Comprueba que viene de nosotros

Cualquiera puede enviar algo a una dirección pública, así que revisa la firma antes de leer el mensaje. Seguimos [Standard Webhooks](https://www.standardwebhooks.com), que tiene bibliotecas listas para usar.

En Node:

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

En Python:

```python
import os
from standardwebhooks import Webhook

webhook = Webhook(os.environ["LEARNQUEST_WEBHOOK_SECRET"])
message = webhook.verify(raw_body, headers)
```

Sin una biblioteca, toma el secreto que va después de `whsec_` y decodifícalo de base64. Úsalo para hacer un HMAC-SHA256 de `id.timestamp.body`, codifica el resultado en base64 y compáralo con la parte que va después de `v1,` en `webhook-signature`. Rechaza el mensaje si la marca de tiempo se desvía más de cinco minutos.

## Responde rápido

Envía cualquier estado `2xx` en menos de diez segundos y haz después el trabajo lento. El mismo mensaje puede llegar dos veces, así que recuerda cada `webhook-id` y omite el que ya hayas procesado.

## ¿Y si mi dirección no responde?

Lo intentamos ocho veces: de inmediato y luego a los 5 segundos, 5 minutos, 30 minutos, 2 horas, 5 horas, 10 horas y otras 10 horas.

Después de cinco días sin una sola respuesta buena, dejamos de enviar ahí y te escribimos un correo. Una dirección que responde `410 Gone` se detiene enseguida. Cuando la tuya vuelva a funcionar, elige **Volver a enviar** junto a la dirección y **Enviarlo otra vez** junto a cada mensaje que te haya faltado.
