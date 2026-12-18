---
title: "Chat: a playground environment that runs in one browser tab"
status: ready
updated: 2026-12-18
rfc: "0262-campfire-port"
cluster: campfire-app
packages: [examples, browser-runtime]
deps: [playground-runtime-loads-chat-packages]
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Operator request, 2026-12-18: the chat app appears in the website playground with enough seed data to feel like a chat that is in use. Rulings the same day: the playground runs `examples/chat` itself, not a trimmed copy; the seed is small (about 500 messages); the stories live in RFC 0262.

`examples/chat` is set up for a server: `config/database.ts` uses `node-sqlite` with four databases (primary, cable, cache, queue); `config/cable.ts` uses Solid Cable; production uses Solid Queue, which needs the `bin/jobs` process; `config/storage.ts` writes uploads to disk. A playground tab has one SQLite database through `expo-sqlite` (`examples/browser-sqlite/config/database.ts`), Action Cable on the in-tab transport with the async adapter (`tab-action-cable-transport`, `packages/browser-runtime/lib/preview-cable.ts`), no second process, and a virtual filesystem (`packages/browser-runtime/lib/vfs.ts`). Upstream's own `performance` environment is the precedent for an extra environment.

## Acceptance criteria

- [ ] `config/environments/playground.ts` and a `playground` entry in `config/database.ts`, `config/cable.ts` and `config/storage.ts`; no other file in `examples/chat` changes for the playground
- [ ] One `expo-sqlite` database; Action Cable on the async adapter; jobs on an in-tab adapter, so mentions, unread counts and other job work happen without `bin/jobs`; a cache store that needs no database of its own
- [ ] Uploads and variants are stored where the playground keeps the app's data, and survive a restart of the app in the tab
- [ ] Session cookies and CSRF work in the preview, and SSL is not forced
- [ ] The development, test and production environments are unchanged, and the chat app's test suite passes
- [ ] Each setting that differs from production says why, in a comment
