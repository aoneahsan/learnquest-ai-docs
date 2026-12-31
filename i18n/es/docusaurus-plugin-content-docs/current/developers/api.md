---
id: api
title: "Usa la API de LearnQuest"
sidebar_label: "La API"
description: "Crea una clave de acceso, lee misiones y paradas terminadas, y crea un quiz con la API de LearnQuest. Páginas, límites y errores, con ejemplos."
---

# Usa la API de LearnQuest

La API lee tu mapa y crea actividades con HTTPS y JSON simples. Todas las direcciones empiezan con:

```text
https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1
```

## Crear una clave

1. Abre [Conexiones, Claves](https://learnqai.aoneahsan.com/settings/developers?tab=keys) y elige **Crear una clave**.
2. Ponle el nombre de lo que la va a usar.
3. Marca lo que puede hacer y elige cuándo termina: 30, 90 o 365 días. Solo una clave que no puede cambiar nada puede quedar sin fecha de fin.
4. Cópiala. Empieza con `lq_pat_`.

No la pongas en páginas web ni en código público. Quien tenga la clave puede hacer lo que marcaste.

## Tu primera solicitud

```bash
export LEARNQUEST_KEY="lq_pat_..."

curl "https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1/quests?land.eq=science&limit=5" \
  -H "Authorization: Bearer $LEARNQUEST_KEY"
```

`GET /token` te dice qué clave enviaste y qué puede hacer. Es una buena primera llamada cuando algo se rechaza.

## ¿Qué puedo leer y cambiar?

| Dirección | Leer | Crear | Cambiar | Eliminar | Permiso |
|---|---|---|---|---|---|
| `/quests` | sí | | | | `quests:read` |
| `/activities` | sí | | | | `quests:read` |
| `/custom_activities` | sí | sí | sí | sí | `custom_activities:read`, `:write`, `:delete` |
| `/assignments` | sí | sí | | sí | `assignments:read`, `:write`, `:delete` |
| `/progress` | sí | | | | `progress:read` |

Agrega un id para leer un solo registro: `/progress/{id}`. Las actividades del mapa llegan sin sus respuestas.

Las herramientas que leen OpenAPI 3.1 pueden cargar [la descripción completa](https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1/openapi.json). No necesita clave.

## Filtrar, ordenar y pasar de página

Un filtro es un campo, un punto y una comparación: `land.eq=words`, `played_on.gte=2026-12-01`, `due_on.lte=2027-01-31`. Las tierras son `numbers`, `words`, `science`, `art` y `code`.

Una página trae 20 registros, a menos que pidas otro `limit`, hasta 50. Cuando hay más, la respuesta trae un cursor. Envíalo de vuelta como `cursor`, con los mismos filtros:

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

`next_cursor` es `null` en la última página.

## Crear un quiz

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

Un quiz tiene de 1 a 20 preguntas con 2 a 6 respuestas cada una. `answer` es el lugar de la correcta, contando desde 0.

Queda como borrador hasta que lo apruebas en LearnQuest. Si se cambia uno por la API, vuelve a ser borrador, así que ningún niño encuentra una pregunta que no hayas leído.

`Idempotency-Key` es opcional. Si tu solicitud se queda sin respuesta, envíala otra vez con la misma clave dentro de las 24 horas y recibirás el primer quiz, no un segundo.

## Límites

Una clave puede hacer 120 solicitudes por minuto. Tu plan fija el número por día. Cada respuesta dice cómo vas en `ratelimit-limit`, `ratelimit-remaining` y `ratelimit-reset`, que cuenta en segundos. Después de un `429`, espera los segundos que indica `retry-after`.

## Cuando algo sale mal

```json
{
  "error": {
    "code": "scope_required",
    "message": "...",
    "correlation_id": "req_4f1c2a9be07d5e63"
  }
}
```

| Estado | `code` | Qué hacer |
|---|---|---|
| 400 | `invalid_request` | Lee `message`. Falta un campo o tiene un valor que no podemos aceptar. |
| 401 | `invalid_token` | La clave es incorrecta, terminó o se desactivó. |
| 403 | `scope_required` | Crea una clave con ese permiso marcado. Una clave nunca lo recibe después. |
| 403 | `plan_limit` | Se acabó el espacio de tu plan. |
| 404 | `not_found` | No existe, o no es tuyo. |
| 409 | `conflict` | Ya está ahí, o una regla de LearnQuest dijo que no. `message` dice cuál de las dos. |
| 413 | `payload_too_large` | Envía menos de 64 KB. |
| 429 | `rate_limited` | Espera y vuelve a intentarlo. |
| 500 | `internal` | Es cosa nuestra. Envíanos el `correlation_id`. |

## Reemplazar una clave

**Reemplazar** te da una clave nueva y deja la anterior funcionando durante 24 horas. **Desactivar** detiene una clave de inmediato.

Puedes volver a ver una clave durante diez minutos después de iniciar sesión. Con el acceso en dos pasos activado, pedimos un código nuevo cada vez.
