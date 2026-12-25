---
id: assistants
title: Connect Claude, ChatGPT or Cursor
sidebar_label: Assistants
description: "Connect Claude, ChatGPT, Claude Code or Cursor to your LearnQuest account, choose what the assistant may see about your map, and disconnect it again."
---

# Connect Claude, ChatGPT or Cursor

Once an assistant is connected, you can ask it things like "Which land did we play most this week?" or "Make a rhyming quiz for tomorrow." Give it this address:

```text
https://fwossyjlnhgcptopggin.supabase.co/functions/v1/mcp
```

It's an MCP server, the kind of address these assistants know how to use. The same address with a copy button is in [Connections](https://learnqai.aoneahsan.com/settings/developers).

## Claude

1. Open Claude's settings, then Connectors.
2. Choose **Add custom connector** and paste the address above.
3. Sign in to LearnQuest and pick what Claude may see.

## ChatGPT

1. Open ChatGPT's settings and find the page for connectors.
2. Create a new one with the address above.
3. Sign in to LearnQuest and pick what ChatGPT may see.

Some ChatGPT plans don't offer connectors of your own.

## Claude Code

```bash
claude mcp add --transport http learnquest https://fwossyjlnhgcptopggin.supabase.co/functions/v1/mcp
```

Then type `/mcp`, choose learnquest and sign in.

## Cursor

Open Cursor's settings, then MCP, and add a new server:

```json
{
  "mcpServers": {
    "learnquest": {
      "url": "https://fwossyjlnhgcptopggin.supabase.co/functions/v1/mcp"
    }
  }
}
```

## What will it be able to do?

Only what you tick when you connect it. It can read quests, finished stops and your own activities. If you allow it, it can also write a quiz or set a quest for a class.

- A quiz it writes is a draft until you approve it in LearnQuest.
- It can't delete anything by itself. It asks, you get a link to LearnQuest, and you decide there. The link lasts ten minutes.
- It never gets a child's name, age, avatar or friends. A finished stop carries an id in place of a child.

What you type to an assistant goes to the company that makes it, so leave children's names out of your questions too.

## Disconnect it

Open Connections, find it under **Connected now** and choose **Disconnect**. It loses access at once.

## It says it isn't connected

- Check that you signed in with the email your LearnQuest account uses.
- Look at how many assistants you have. The Free plan has room for three.
- Remove the connection on both sides, then add it again.
