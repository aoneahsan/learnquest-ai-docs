---
id: assistants
title: "Claude、ChatGPT、Cursorをつなぐ"
sidebar_label: "アシスタント"
description: "Claude、ChatGPT、Claude Code、CursorをLearnQuestのアカウントにつなぎ、地図の何を見せるかを選び、連携を解除する方法です。"
---

# Claude、ChatGPT、Cursorをつなぐ

アシスタントをつなぐと、「今週いちばん遊んだランドは？」や「明日のために韻のクイズを作って」のように頼めます。次のアドレスを伝えてください。

```text
https://fwossyjlnhgcptopggin.supabase.co/functions/v1/mcp
```

これはMCPサーバーといい、こうしたアシスタントが使い方を知っている種類のアドレスです。同じアドレスは、コピーボタンつきで[「連携」](https://learnqai.aoneahsan.com/settings/developers)にもあります。

## Claude

1. Claudeの設定を開き、「コネクタ」に進みます。
2. **カスタムコネクタを追加**を選び、上のアドレスを貼りつけます。
3. LearnQuestにログインし、Claudeに見せるものを選びます。

## ChatGPT

1. ChatGPTの設定を開き、コネクタのページを探します。
2. 上のアドレスで新しいコネクタを作ります。
3. LearnQuestにログインし、ChatGPTに見せるものを選びます。

ChatGPTのプランによっては、自分のコネクタを追加できません。

## Claude Code

```bash
claude mcp add --transport http learnquest https://fwossyjlnhgcptopggin.supabase.co/functions/v1/mcp
```

次に`/mcp`と入力し、learnquestを選んでログインします。

## Cursor

Cursorの設定を開き、「MCP」に進んで、新しいサーバーを追加します。

```json
{
  "mcpServers": {
    "learnquest": {
      "url": "https://fwossyjlnhgcptopggin.supabase.co/functions/v1/mcp"
    }
  }
}
```

## 何ができるようになりますか？

つなぐときにチェックを入れたことだけです。クエスト、終えたストップ、自分で作ったアクティビティを読み取れます。許可すれば、クイズを書いたり、クラスにクエストを出したりもできます。

- アシスタントが書いたクイズは、LearnQuestで承認するまで下書きのままです。
- アシスタントだけで何かを削除することはできません。アシスタントが頼むとLearnQuestへのリンクが表示され、そこでご自身が決めます。リンクは10分間有効です。
- お子さんの名前、年齢、アバター、ともだちが渡ることは決してありません。終えたストップには、お子さんの代わりにidがついています。

アシスタントに入力した内容は、それを作っている会社に送られます。質問にもお子さんの名前を入れないでください。

## 連携を解除する

「連携」を開き、**連携中**の中から探して、**連携を解除**を選びます。すぐにアクセスできなくなります。

## つながっていないと表示される

- LearnQuestのアカウントで使っているメールアドレスでログインしたか、確認してください。
- アシスタントの数を確認してください。無料プランでつなげるのは3つまでです。
- 両方の側で連携を削除してから、もう一度追加してください。
