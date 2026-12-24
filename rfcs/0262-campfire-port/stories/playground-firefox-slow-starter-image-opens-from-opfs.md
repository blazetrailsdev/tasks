---
title: "playground-firefox-slow-starter-image-opens-from-opfs"
status: in-progress
updated: 2026-12-24
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11813
claim: "2026-12-24T17:16:05Z"
assignee: "playground-dev-server-reloads-during-first-chat-boot"
blocked-by: null
closed-reason: null
---

## Context

Firefox 150 drops the starter image's download when the server takes more than about 16 seconds to
answer. `packages/browser-runtime/lib/sqlite-worker.ts` (`open`, `fetchImage(starter)`) runs in a worker
the service worker controls, and the request ends in `NS_ERROR_ABORT`. `openSqlite` in
`packages/browser-runtime/lib/expo-sqlite-opfs.ts` then falls back to `askHolder` and to a second
download, so the tab runs on the starter database in memory (`storage` is `starter`) and saves nothing.

Measured on a built bundle with the precache list removed, as in dev mode, and `images/chat.sqlite`
delayed by 45 seconds: the request was dropped after 16.3s with the service worker from main and after
16.8s with the one from trails#11718, so page isolation is not the cause.

The playground smoke fails on it with "chat's tab opened its database from starter, not opfs", when a
loaded machine is slow to build chat's image.

## Acceptance criteria

- In Firefox a starter image whose response takes 45 seconds to start still opens from OPFS.
- A tab whose starter download fails says so, and does not silently run on a database it cannot save.
