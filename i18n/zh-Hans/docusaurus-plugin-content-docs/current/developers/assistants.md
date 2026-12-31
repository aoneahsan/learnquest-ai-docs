---
id: assistants
title: "连接 Claude、ChatGPT 或 Cursor"
sidebar_label: "助手"
description: "把 Claude、ChatGPT、Claude Code 或 Cursor 连接到你的 LearnQuest 账号，选择助手可以看到地图的哪些内容，也可以再断开。"
---

# 连接 Claude、ChatGPT 或 Cursor

助手连接好以后，你可以问它“这周我们在哪片大陆玩得最多？”，或者说“为明天做一份押韵测验”。把这个地址给它：

```text
https://fwossyjlnhgcptopggin.supabase.co/functions/v1/mcp
```

这是一个 MCP 服务器，这些助手都知道怎样使用这类地址。[连接](https://learnqai.aoneahsan.com/settings/developers)里有同一个地址，旁边带复制按钮。

## Claude

1. 打开 Claude 的设置，再打开“Connectors”。
2. 选择 **Add custom connector**，粘贴上面的地址。
3. 登录 LearnQuest，选择 Claude 可以查看的内容。

## ChatGPT

1. 打开 ChatGPT 的设置，找到连接器页面。
2. 用上面的地址新建一个连接器。
3. 登录 LearnQuest，选择 ChatGPT 可以查看的内容。

有些 ChatGPT 方案不提供自定义连接器。

## Claude Code

```bash
claude mcp add --transport http learnquest https://fwossyjlnhgcptopggin.supabase.co/functions/v1/mcp
```

然后输入 `/mcp`，选择 learnquest，再登录。

## Cursor

打开 Cursor 的设置，再打开“MCP”，添加一个新服务器：

```json
{
  "mcpServers": {
    "learnquest": {
      "url": "https://fwossyjlnhgcptopggin.supabase.co/functions/v1/mcp"
    }
  }
}
```

## 它能做什么？

只能做你连接时勾选的事。它可以读取探险、已完成的站点和你自己的活动。如果你允许，它还可以写测验，或者给班级布置探险。

- 它写的测验，在你到 LearnQuest 里批准之前都是草稿。
- 它不能自己删除任何内容。它会先提出请求，你会得到一个 LearnQuest 链接，由你在那里决定。链接有效期为十分钟。
- 它绝不会得到孩子的名字、年龄、头像或朋友。已完成的站点带的是一个 id，不会写明是哪个孩子。

你输入给助手的内容会发送给制作它的公司，所以提问时也不要写孩子的名字。

## 断开连接

打开“连接”，在**当前已连接**下面找到它，选择**断开连接**。它会立即失去访问权限。

## 它说没有连接

- 检查你登录时用的是不是 LearnQuest 账号的邮箱。
- 看看你有多少个助手。免费版可以连接三个。
- 在两边都移除连接，然后重新添加。
