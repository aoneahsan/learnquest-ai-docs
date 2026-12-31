---
id: api
title: "Como usar a API do LearnQuest"
sidebar_label: "A API"
description: "Crie uma chave de acesso, leia missões e paradas concluídas e crie um quiz com a API do LearnQuest. Páginas, limites e erros explicados com exemplos."
---

# Como usar a API do LearnQuest

A API lê o seu mapa e cria atividades com HTTPS e JSON simples. Todo endereço começa com:

```text
https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1
```

## Criar uma chave

1. Abra [Conexões, Chaves](https://learnqai.aoneahsan.com/settings/developers?tab=keys) e escolha **Criar uma chave**.
2. Dê a ela o nome daquilo que vai usá-la.
3. Marque o que ela pode fazer e escolha quando ela vence: em 30, 90 ou 365 dias. Só uma chave que não pode mudar nada pode ficar sem data de vencimento.
4. Copie a chave. Ela começa com `lq_pat_`.

Não a deixe em páginas da web nem em código público. Quem tiver a chave pode fazer tudo o que você marcou.

## Seu primeiro pedido

```bash
export LEARNQUEST_KEY="lq_pat_..."

curl "https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1/quests?land.eq=science&limit=5" \
  -H "Authorization: Bearer $LEARNQUEST_KEY"
```

`GET /token` diz qual chave você enviou e o que ela pode fazer. É uma boa primeira chamada quando algo é recusado.

## O que posso ler e mudar?

| Endereço | Ler | Criar | Mudar | Excluir | Permissão |
|---|---|---|---|---|---|
| `/quests` | sim | | | | `quests:read` |
| `/activities` | sim | | | | `quests:read` |
| `/custom_activities` | sim | sim | sim | sim | `custom_activities:read`, `:write`, `:delete` |
| `/assignments` | sim | sim | | sim | `assignments:read`, `:write`, `:delete` |
| `/progress` | sim | | | | `progress:read` |

Acrescente um id para ler um único registro: `/progress/{id}`. As atividades do mapa vêm sem as respostas.

As ferramentas que leem OpenAPI 3.1 podem carregar [a descrição completa](https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1/openapi.json). Ela não precisa de chave.

## Filtrar, ordenar e virar a página

Um filtro é um campo, um ponto e uma comparação: `land.eq=words`, `played_on.gte=2026-12-01`, `due_on.lte=2027-01-31`. As terras são `numbers`, `words`, `science`, `art` e `code`.

Uma página traz 20 registros, a menos que você peça outro `limit`, de até 50. Quando há mais, a resposta traz um cursor. Envie-o de volta como `cursor`, com os mesmos filtros:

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

`next_cursor` é `null` na última página.

## Criar um quiz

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

Um quiz tem de 1 a 20 perguntas, com 2 a 6 respostas cada. `answer` é a posição da resposta certa, contada a partir de 0.

Ele continua sendo um rascunho até você aprová-lo no LearnQuest. Mudar um quiz pela API faz dele um rascunho outra vez, então nenhuma criança encontra uma pergunta que você não leu.

A `Idempotency-Key` é opcional. Se o seu pedido expirar, envie-o de novo com a mesma chave dentro de 24 horas, e você recebe de volta o primeiro quiz, não um segundo.

## Limites

Uma chave pode fazer 120 pedidos por minuto. O seu plano define o número do dia. Cada resposta diz em que ponto você está em `ratelimit-limit`, `ratelimit-remaining` e `ratelimit-reset`, que conta em segundos. Depois de um `429`, espere os segundos indicados em `retry-after`.

## Quando algo dá errado

```json
{
  "error": {
    "code": "scope_required",
    "message": "...",
    "correlation_id": "req_4f1c2a9be07d5e63"
  }
}
```

| Status | `code` | O que fazer |
|---|---|---|
| 400 | `invalid_request` | Leia `message`. Falta um campo ou ele tem um valor que não podemos aceitar. |
| 401 | `invalid_token` | A chave está errada, venceu ou foi desativada. |
| 403 | `scope_required` | Crie uma chave com essa permissão marcada. Uma chave nunca ganha uma permissão depois. |
| 403 | `plan_limit` | O espaço do seu plano já foi todo usado. |
| 404 | `not_found` | Não existe ou não é seu. |
| 409 | `conflict` | Já está lá, ou uma regra do LearnQuest disse não. `message` diz qual. |
| 413 | `payload_too_large` | Envie menos de 64 KB. |
| 429 | `rate_limited` | Espere e tente de novo. |
| 500 | `internal` | O problema é nosso. Envie o `correlation_id` para nós. |

## Substituir uma chave

**Substituir** dá a você uma chave nova e mantém a antiga funcionando por 24 horas. **Desativar** interrompe uma chave na hora.

Você pode ver uma chave de novo durante dez minutos depois de entrar. Com o login em duas etapas ativado, pedimos um código novo a cada vez.
