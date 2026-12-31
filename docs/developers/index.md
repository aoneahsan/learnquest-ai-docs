---
id: index
slug: /developers
title: Connect LearnQuest to another app
sidebar_label: Overview
description: "Four ways to let another app read your LearnQuest map: access keys, assistants, webhooks and calendars, and what never leaves about a child."
---

# Connect LearnQuest to another app

A parent or teacher can let another app read their map or make activities for them. There are four ways to do it, and all of them live in [Account, Connections](https://learnqai.aoneahsan.com/settings/developers).

| You want to | Use | Start here |
|---|---|---|
| Ask Claude, ChatGPT or Cursor about the week | An assistant | [Connect an assistant](/developers/assistants) |
| Read your map from your own script | An access key | [Use the API](/developers/api) |
| Hear about a finished stop right away | A webhook | [Receive webhooks](/developers/webhooks) |
| See due dates in your calendar | A calendar link | [Below](#due-dates-in-your-calendar) |

## What leaves LearnQuest about a child?

Finished stops, and nothing that says whose they are. Each stop carries the land, one to three stars, the day, and a learner id made for your account alone. Another guide of the same child sees a different id.

A name, an age, an avatar, a friend or a cheer never leaves, on any of the four ways.

## What can each plan connect?

| | Free | Family and Classroom |
|---|---|---|
| Access keys | 5 | 25 |
| Webhook addresses | 3 | 20 |
| Connected assistants | 3 | 10 |
| Calendar links | 3 | 10 |
| Requests a day, from keys and assistants together | 5,000 | 50,000 |

Your own numbers are in the Usage tab. A teen's linked account can't make connections.

## Due dates in your calendar {#due-dates-in-your-calendar}

Teachers can make a link that shows every quest they set on its due date. In Connections, open Calendar and choose **Make a link**. Then paste it where your calendar adds a calendar from a web address.

Google, Apple and Outlook decide how often they look, so a new due date can take hours to show up. Anyone with the link can read those dates. If it gets out, turn it off and make another.

## Keeping it safe

- Turn on [two-step sign-in](/guides/two-step-sign-in). After that, making or showing a key asks for a fresh code.
- Give each script its own key. You can then turn one off without breaking the others.
- We email you when a key is made, an app connects or a webhook address is added. If it wasn't you, open Connections and turn it off.
