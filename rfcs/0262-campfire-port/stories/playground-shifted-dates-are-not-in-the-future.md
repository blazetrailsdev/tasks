---
title: "playground-shifted-dates-are-not-in-the-future"
status: in-progress
updated: 2026-12-22
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11718
claim: "2026-12-22T17:25:06Z"
assignee: "playground-firefox-webkit-analyze-images"
blocked-by: null
closed-reason: null
---

## Context

A chat tab misses messages after its Action Cable connection drops in its first minutes. On reconnect
`examples/chat/app/javascript/controllers/refresh_room_controller.js:19` asks for messages `since` the
room's `loadedAt`, which is the room's `updated_at`. In the playground that time is in the future.

`packages/browser-runtime/lib/app-image.ts` (the `newest` meta key, line 178 on) shifts every date so that
the newest `messages.created_at` is now. The seed runs for minutes of dates after that message: in a built
image the newest message is `01:17:20` and `rooms.updated_at` is `01:24:37`, so the shifted room is about
7 minutes ahead. A smoke run in Firefox asked `refresh?since=` 01:32:34 at 01:26:45.

In the smoke this is the "Hello over Action Cable" step timing out when a loaded machine drops the
connection (`packages/website/playground/scripts/smoke.mjs`). It was seen in 2 Firefox runs.

## Acceptance criteria

- After the shift no date in chat's database is later than now, and the newest message is still from now.
- A chat tab whose connection drops right after boot shows the messages sent while it was away.
