---
title: "The playground's in-memory database fallback has FTS5, so chat boots without OPFS"
status: in-progress
updated: 2026-12-20
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: 4
pr: trails#11639
claim: "2026-12-20T20:20:52Z"
assignee: "unread-rooms-system-test-misses-unread-mark"
blocked-by: null
closed-reason: null
---

## Context

Without OPFS (Playwright webkit, Safari private windows), the playground tab
runs its database on sql.js in memory
(`packages/browser-runtime/lib/expo-sqlite-sqljs.ts:1-5`, `sql.js/dist/sql-wasm.wasm`).
That build has no FTS5, so chat's message-search migration fails with
`no such module: fts5` and chat cannot boot there. Campfire's search index is
an FTS5 virtual table (`vendor/campfire/v1.5.13/db/migrate/*_create_message_search_index.rb`).
trails#11556 runs the smoke's chat section only where the tab has OPFS
(`packages/website/playground/scripts/smoke.mjs`, the `dataset.storage !== "opfs"` guard).
`@sqlite.org/sqlite-wasm`, already a dependency, ships FTS5.

## Acceptance criteria

- The in-memory fallback runs on a SQLite build with FTS5 (for example
  `@sqlite.org/sqlite-wasm`'s in-memory VFS), keeping its current interface.
- Chat boots in a tab without OPFS, and the smoke's OPFS guard around the chat
  section is removed, so the section runs on webkit too.
