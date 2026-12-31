---
id: api
title: "使用 LearnQuest API"
sidebar_label: "The API"
description: "用 LearnQuest API 生成访问密钥、读取探险和已完成的站点，并制作测验。分页、限额和错误都配有示例说明。"
---

# 使用 LearnQuest API

API 通过普通的 HTTPS 和 JSON 读取你的地图、制作活动。每个地址都这样开头：

```text
https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1
```

## 生成密钥

1. 打开[连接，密钥](https://learnqai.aoneahsan.com/settings/developers?tab=keys)，选择**生成密钥**。
2. 用将要使用它的程序来命名。
3. 勾选它可以做什么，再选择到期时间：30、90 或 365 天。只有不能更改任何内容的密钥，才可以没有到期日期。
4. 复制它。它以 `lq_pat_` 开头。

不要把它放进网页或公开的代码。谁拿到密钥，谁就能做你勾选的那些事。

## 你的第一个请求

```bash
export LEARNQUEST_KEY="lq_pat_..."

curl "https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1/quests?land.eq=science&limit=5" \
  -H "Authorization: Bearer $LEARNQUEST_KEY"
```

`GET /token` 会告诉你发送的是哪个密钥，以及它可以做什么。请求被拒绝时，先试试它。

## 可以读取和更改什么？

| 地址 | 读取 | 制作 | 更改 | 删除 | 权限 |
|---|---|---|---|---|---|
| `/quests` | 可以 | | | | `quests:read` |
| `/activities` | 可以 | | | | `quests:read` |
| `/custom_activities` | 可以 | 可以 | 可以 | 可以 | `custom_activities:read`, `:write`, `:delete` |
| `/assignments` | 可以 | 可以 | | 可以 | `assignments:read`, `:write`, `:delete` |
| `/progress` | 可以 | | | | `progress:read` |

加上 id 就能读取一条记录：`/progress/{id}`。地图上的活动不附带答案。

能读取 OpenAPI 3.1 的工具，可以载入[完整说明](https://fwossyjlnhgcptopggin.supabase.co/functions/v1/api/v1/openapi.json)。它不需要密钥。

## 筛选、排序和翻页

筛选条件由字段、点和比较方式组成：`land.eq=words`、`played_on.gte=2026-12-01`、`due_on.lte=2027-01-31`。大陆有 `numbers`、`words`、`science`、`art` 和 `code`。

每页有 20 条记录，也可以用 `limit` 指定别的数目，最多 50。如果还有更多，响应里会带一个游标。把它作为 `cursor` 发回来，并使用同样的筛选条件：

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

最后一页的 `next_cursor` 是 `null`。

## 制作测验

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

一份测验有 1 到 20 道题，每道题有 2 到 6 个答案。`answer` 是正确答案的位置，从 0 开始数。

在你到 LearnQuest 里批准之前，它一直是草稿。通过 API 更改后，它会重新变成草稿，所以孩子不会遇到你没读过的题目。

`Idempotency-Key` 可以不填。如果请求超时，请在 24 小时内用同一个键再发送一次，你会得到第一次的那份测验，而不是第二份。

## 限额

一个密钥每分钟可以发送 120 个请求。每日数量由你的方案决定。每个响应都会在 `ratelimit-limit`、`ratelimit-remaining` 和 `ratelimit-reset` 里告诉你目前的用量，最后一个以秒计算。收到 `429` 后，请等待 `retry-after` 里写明的秒数。

## 出错的时候

```json
{
  "error": {
    "code": "scope_required",
    "message": "...",
    "correlation_id": "req_4f1c2a9be07d5e63"
  }
}
```

| 状态 | `code` | 怎么办 |
|---|---|---|
| 400 | `invalid_request` | 阅读 `message`。缺少某个字段，或者某个值我们无法接受。 |
| 401 | `invalid_token` | 密钥错误、已到期或已关闭。 |
| 403 | `scope_required` | 生成一个勾选了该权限的密钥。已有的密钥以后不能增加权限。 |
| 403 | `plan_limit` | 你的方案额度已经用完。 |
| 404 | `not_found` | 它不存在，或者不属于你。 |
| 409 | `conflict` | 它已经存在，或者 LearnQuest 的某条规则不允许。`message` 会说明是哪一种。 |
| 413 | `payload_too_large` | 发送的内容要小于 64 KB。 |
| 429 | `rate_limited` | 等一等，再试一次。 |
| 500 | `internal` | 是我们这边的问题。请把 `correlation_id` 发给我们。 |

## 更换密钥

**更换**会给你一个新密钥，旧密钥还能再用 24 小时。**关闭**会让密钥立即失效。

登录后的十分钟内，你可以再次查看密钥。如果开启了两步登录，每次都会要求输入新的代码。
