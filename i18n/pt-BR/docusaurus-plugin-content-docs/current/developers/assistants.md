---
id: assistants
title: "Conectar o Claude, o ChatGPT ou o Cursor"
sidebar_label: "Assistentes"
description: "Conecte o Claude, o ChatGPT, o Claude Code ou o Cursor à sua conta do LearnQuest, escolha o que o assistente pode ver do seu mapa e desconecte depois."
---

# Conectar o Claude, o ChatGPT ou o Cursor

Quando um assistente está conectado, você pode pedir coisas como “Em que terra jogamos mais esta semana?” ou “Crie um quiz de rimas para amanhã.” Dê a ele este endereço:

```text
https://fwossyjlnhgcptopggin.supabase.co/functions/v1/mcp
```

É um servidor MCP, o tipo de endereço que esses assistentes sabem usar. O mesmo endereço, com um botão para copiar, está em [Conexões](https://learnqai.aoneahsan.com/settings/developers).

## Claude

1. Abra as configurações do Claude e depois Conectores.
2. Escolha **Adicionar conector personalizado** e cole o endereço acima.
3. Entre no LearnQuest e escolha o que o Claude pode ver.

## ChatGPT

1. Abra as configurações do ChatGPT e ache a página de conectores.
2. Crie um novo com o endereço acima.
3. Entre no LearnQuest e escolha o que o ChatGPT pode ver.

Alguns planos do ChatGPT não oferecem conectores próprios.

## Claude Code

```bash
claude mcp add --transport http learnquest https://fwossyjlnhgcptopggin.supabase.co/functions/v1/mcp
```

Depois digite `/mcp`, escolha learnquest e entre na conta.

## Cursor

Abra as configurações do Cursor, depois MCP, e adicione um novo servidor:

```json
{
  "mcpServers": {
    "learnquest": {
      "url": "https://fwossyjlnhgcptopggin.supabase.co/functions/v1/mcp"
    }
  }
}
```

## O que ele vai poder fazer?

Só o que você marcar ao conectar. Ele pode ler missões, paradas concluídas e as suas próprias atividades. Se você permitir, também pode escrever um quiz ou passar uma missão para uma turma.

- Um quiz que ele escreve é um rascunho até você aprová-lo no LearnQuest.
- Ele não consegue excluir nada por conta própria. Ele pede, você recebe um link para o LearnQuest e decide ali. O link dura dez minutos.
- Ele nunca recebe o nome, a idade, o avatar nem os amigos de uma criança. Uma parada concluída traz um id no lugar da criança.

O que você digita para um assistente vai para a empresa que o faz, então deixe os nomes das crianças fora das suas perguntas também.

## Desconectar o assistente

Abra Conexões, ache-o em **Conectados agora** e escolha **Desconectar**. Ele perde o acesso na hora.

## Ele diz que não está conectado

- Confira se você entrou com o e-mail que a sua conta do LearnQuest usa.
- Veja quantos assistentes você tem. O plano Grátis tem lugar para três.
- Remova a conexão dos dois lados e adicione-a de novo.
