---
id: webhooks
title: "Receber webhooks do LearnQuest"
sidebar_label: "Webhooks"
description: "Receba uma mensagem assinada quando uma criança conclui uma parada ou uma tarefa é passada. Confira se veio do LearnQuest e veja quando reenviamos."
---

# Receber webhooks do LearnQuest

Um webhook é uma mensagem que enviamos ao seu endereço na web no momento em que algo acontece. O seu script não precisa ficar perguntando.

## Adicionar um endereço

1. Abra [Conexões, Webhooks](https://learnqai.aoneahsan.com/settings/developers?tab=webhooks) e escolha **Adicionar um endereço**.
2. Informe um endereço público que comece com `https://`. Redes privadas e redirecionamentos são recusados.
3. Marque o que você quer saber e copie o segredo. Ele começa com `whsec_`.
4. Escolha **Enviar um teste**. A resposta aparece em **O que enviamos**.

## O que vocês enviam?

| `type` | Quando | `data` contém |
|---|---|---|
| `progress.recorded` | Uma parada é concluída | `id`, `learner`, `land`, `stars`, `played_on` |
| `custom_activity.created` | Você cria uma atividade | A atividade, com as perguntas dela |
| `custom_activity.updated` | Uma atividade muda | A atividade, com as perguntas dela |
| `custom_activity.deleted` | Uma atividade é excluída | `id` |
| `assignment.created` | Uma missão é passada para uma turma | `id`, `classroom_id`, `quest_id`, `quest_title`, `due_on`, `created_at` |
| `assignment.deleted` | Uma tarefa é removida | `id` |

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

`learner` é o mesmo id que a API dá a você. Ele nunca vem com um nome.

## Confira se a mensagem veio de nós

Qualquer pessoa pode enviar algo para um endereço público, então confira a assinatura antes de ler a mensagem. Seguimos o [Standard Webhooks](https://www.standardwebhooks.com), que tem bibliotecas prontas.

Em Node:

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

Em Python:

```python
import os
from standardwebhooks import Webhook

webhook = Webhook(os.environ["LEARNQUEST_WEBHOOK_SECRET"])
message = webhook.verify(raw_body, headers)
```

Sem uma biblioteca, pegue o segredo depois de `whsec_` e decodifique-o de base64. Use-o para calcular um HMAC-SHA256 de `id.timestamp.body`, codifique o resultado em base64 e compare com a parte depois de `v1,` em `webhook-signature`. Recuse a mensagem se o horário tiver mais de cinco minutos de diferença.

## Responda depressa

Envie qualquer status `2xx` em até dez segundos e faça o trabalho demorado depois. A mesma mensagem pode chegar duas vezes, então guarde cada `webhook-id` e pule os que você já tratou.

## E se o meu endereço estiver fora do ar?

Tentamos oito vezes: na hora e depois de 5 segundos, 5 minutos, 30 minutos, 2 horas, 5 horas, 10 horas e mais 10 horas.

Depois de cinco dias sem nenhuma resposta boa, paramos de enviar para lá e avisamos você por e-mail. Um endereço que responde `410 Gone` é interrompido na mesma hora. Quando o seu voltar a funcionar, escolha **Voltar a enviar** ao lado do endereço e **Enviar de novo** ao lado de cada mensagem que você perdeu.
