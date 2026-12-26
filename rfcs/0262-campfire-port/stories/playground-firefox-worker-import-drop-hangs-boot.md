---
title: "playground-firefox-worker-import-drop-hangs-boot"
status: in-progress
updated: 2026-12-26
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11877
claim: "2026-12-26T03:14:33Z"
assignee: "playground-dropped-runtime-document-hangs-boot"
blocked-by: null
closed-reason: null
---

## Context

In Firefox a playground boot stops at "Loading SQLite…" for good when a request for a module that
the SQLite worker imports is dropped. Measured while working on
`playground-boot-survives-network-change`: a Vite middleware destroyed the socket of every request
for `sqlite3.wasm?import&url` (a static import at the top of
`packages/browser-runtime/lib/sqlite-worker.ts`), and Firefox was still at "Loading SQLite…" 30s
after the requests were allowed again. `origin/main` (4ff3e1caf5) does the same.

Firefox fires no `error` event on the `Worker` when a module in its graph fails to load, so
`worker.onerror` in `connect` (`packages/browser-runtime/lib/expo-sqlite-opfs.ts`) never runs and
`openSqlite` waits for an answer that cannot come. When the worker's own script is dropped the event
does fire, and `openSqlite` starts the worker again. Chromium fires it in both cases.

No Rails counterpart: this is the playground's boot.

## Acceptance criteria

- [ ] In Firefox, a boot whose SQLite worker loses a request for a module it imports starts the
      worker again, or ends in "Boot failed" with a reason, instead of waiting for good.
- [ ] A worker that is only slow to load is not stopped.
