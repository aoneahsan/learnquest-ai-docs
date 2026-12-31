---
id: index
slug: /developers
title: "Conectar o LearnQuest a outro app"
sidebar_label: "Visão geral"
description: "Quatro jeitos de deixar outro app ler o seu mapa do LearnQuest: chaves, assistentes, webhooks e calendários, e o que nunca sai sobre uma criança."
---

# Conectar o LearnQuest a outro app

Uma mãe, um pai ou um professor pode deixar outro app ler o mapa ou criar atividades. Há quatro jeitos de fazer isso, e todos ficam em [Conta, Conexões](https://learnqai.aoneahsan.com/settings/developers).

| Você quer | Use | Comece aqui |
|---|---|---|
| Perguntar ao Claude, ao ChatGPT ou ao Cursor sobre a semana | Um assistente | [Conectar um assistente](/developers/assistants) |
| Ler o seu mapa com um script seu | Uma chave de acesso | [Usar a API](/developers/api) |
| Saber de uma parada concluída na mesma hora | Um webhook | [Receber webhooks](/developers/webhooks) |
| Ver os prazos no seu calendário | Um link de calendário | [Abaixo](#due-dates-in-your-calendar) |

## O que sai do LearnQuest sobre uma criança?

Paradas concluídas, e nada que diga de quem são. Cada parada leva a terra, de uma a três estrelas, o dia e um id de aluno criado só para a sua conta. Outro guia da mesma criança vê um id diferente.

Um nome, uma idade, um avatar, um amigo ou um aplauso nunca sai, em nenhum dos quatro jeitos.

## O que cada plano pode conectar?

| | Grátis | Família e Sala de aula |
|---|---|---|
| Chaves de acesso | 5 | 25 |
| Endereços de webhook | 3 | 20 |
| Assistentes conectados | 3 | 10 |
| Links de calendário | 3 | 10 |
| Pedidos por dia, de chaves e assistentes juntos | 5,000 | 50,000 |

Os seus números estão na aba Uso. A conta vinculada de um adolescente não pode criar conexões.

## Prazos no seu calendário {#due-dates-in-your-calendar}

Os professores podem criar um link que mostra cada missão que passaram, no dia do prazo. Em Conexões, abra Calendário e escolha **Criar um link**. Depois cole-o onde o seu calendário adiciona um calendário por endereço da web.

O Google, a Apple e o Outlook decidem de quanto em quanto tempo consultam o link, então um prazo novo pode levar horas para aparecer. Quem tiver o link pode ler essas datas. Se ele vazar, desative-o e crie outro.

## Como manter tudo seguro

- Ative o [login em duas etapas](/guides/two-step-sign-in). Depois disso, criar ou mostrar uma chave pede um código novo.
- Dê a cada script a sua própria chave. Assim você pode desativar uma sem quebrar as outras.
- Mandamos um e-mail quando uma chave é criada, um app se conecta ou um endereço de webhook é adicionado. Se não foi você, abra Conexões e desative.
