---
id: assistants
title: "Conecta Claude, ChatGPT o Cursor"
sidebar_label: "Asistentes"
description: "Conecta Claude, ChatGPT, Claude Code o Cursor a tu cuenta de LearnQuest, elige qué puede ver el asistente de tu mapa y desconéctalo cuando quieras."
---

# Conecta Claude, ChatGPT o Cursor

Con un asistente conectado, puedes preguntarle cosas como “¿Qué tierra jugamos más esta semana?” o “Crea un quiz de rimas para mañana”. Dale esta dirección:

```text
https://fwossyjlnhgcptopggin.supabase.co/functions/v1/mcp
```

Es un servidor MCP, el tipo de dirección que estos asistentes saben usar. La misma dirección, con un botón para copiarla, está en [Conexiones](https://learnqai.aoneahsan.com/settings/developers).

## Claude

1. Abre la configuración de Claude y después Connectors.
2. Elige **Add custom connector** y pega la dirección de arriba.
3. Inicia sesión en LearnQuest y elige qué puede ver Claude.

## ChatGPT

1. Abre la configuración de ChatGPT y busca la página de conectores.
2. Crea uno nuevo con la dirección de arriba.
3. Inicia sesión en LearnQuest y elige qué puede ver ChatGPT.

Algunos planes de ChatGPT no ofrecen conectores propios.

## Claude Code

```bash
claude mcp add --transport http learnquest https://fwossyjlnhgcptopggin.supabase.co/functions/v1/mcp
```

Después escribe `/mcp`, elige learnquest e inicia sesión.

## Cursor

Abre la configuración de Cursor, luego MCP, y agrega un servidor nuevo:

```json
{
  "mcpServers": {
    "learnquest": {
      "url": "https://fwossyjlnhgcptopggin.supabase.co/functions/v1/mcp"
    }
  }
}
```

## ¿Qué podrá hacer?

Solo lo que marcas al conectarlo. Puede leer misiones, paradas terminadas y tus propias actividades. Si lo permites, también puede escribir un quiz o asignar una misión a una clase.

- Un quiz que escribe es un borrador hasta que lo apruebas en LearnQuest.
- No puede eliminar nada por su cuenta. Lo pide, recibes un enlace a LearnQuest y ahí decides tú. El enlace dura diez minutos.
- Nunca recibe el nombre, la edad, el avatar ni los amigos de un niño. Una parada terminada lleva un id en lugar de un niño.

Lo que escribes a un asistente va a la empresa que lo hace, así que tampoco pongas nombres de niños en tus preguntas.

## Desconectarlo

Abre Conexiones, búscalo en **Conectados ahora** y elige **Desconectar**. Pierde el acceso de inmediato.

## Dice que no está conectado

- Comprueba que iniciaste sesión con el correo que usa tu cuenta de LearnQuest.
- Mira cuántos asistentes tienes. El plan Gratis tiene lugar para tres.
- Quita la conexión en los dos lados y agrégala otra vez.
