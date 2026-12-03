---
title: "Run the runtime's SQLite in a worker on OPFS, with an in-memory fallback"
status: blocked
updated: 2026-12-03
rfc: "0270-browser-app-images"
cluster: null
packages: ["browser-runtime"]
deps: []
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: "2026-12-03T02:11:41Z"
assignee: "sqlite-wasm-opfs-worker"
blocked-by: "operator decision: story requires adding @sqlite.org/sqlite-wasm (opfs-sahpool VFS) to @blazetrails/browser-runtime, which is not in the workspace; the spawn prompt's hard rule forbids new third-party runtime deps. Needs a ruling allowing the dependency before this can be built."
closed-reason: null
---

## Context

`packages/browser-runtime/lib/expo-sqlite-sqljs.ts` holds databases in memory
with sql.js and `exportDatabase` copies the whole file after every request
(`lib/main.ts:255`). `@sqlite.org/sqlite-wasm`'s `opfs-sahpool` VFS gives
file-backed storage but runs only in a dedicated Worker.

## Acceptance criteria

- [ ] A SQLite worker opens each app on its own `opfs-sahpool` pool, named
      from the app's id, so tabs on different apps never contend
- [ ] The worker imports bytes into a pool with `importDb` and exports them
      with `exportFile`, between statements
- [ ] A tab that cannot take an app's pool asks the holder over a
      `BroadcastChannel` named for the app; the holder answers with
      `exportFile` bytes, and the tab runs on them in memory and reports it
      for the host's not-saved notice
- [ ] With no answer within two seconds, the tab runs on the app's starter
      image in memory and reports the same
- [ ] The expo-sqlite shim keeps its async API and talks to the worker; the
      sqlite3 adapter is unchanged
- [ ] Without OPFS (feature-detected), the shim falls back to in-memory sql.js
      and the runtime reports it so the host can show a "cannot save" banner

## Verification

`pnpm playground:smoke` on Chromium, Firefox and WebKit, plus a run whose init
script removes `navigator.storage.getDirectory` and reaches the fallback, and
a second page on the same app that boots on the holder's copy.
