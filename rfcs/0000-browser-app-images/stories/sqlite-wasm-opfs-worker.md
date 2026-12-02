---
title: "Run the runtime's SQLite in a worker on OPFS, with an in-memory fallback"
status: draft
updated: 2026-12-02
rfc: "0000-browser-app-images"
cluster: null
packages: ["browser-runtime"]
deps: []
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

`packages/browser-runtime/lib/expo-sqlite-sqljs.ts` holds databases in memory
with sql.js and `exportDatabase` copies the whole file after every request
(`lib/main.ts:255`). `@sqlite.org/sqlite-wasm`'s `opfs-sahpool` VFS gives
file-backed storage but runs only in a dedicated Worker.

## Acceptance criteria

- [ ] A SQLite worker opens each app on its own `opfs-sahpool` pool, named
      from the app's id, so tabs on different apps never contend
- [ ] A tab that cannot take an app's pool (another tab holds it) runs on an
      in-memory copy and reports it, for the host's not-saved notice
- [ ] The worker exports an image with `VACUUM INTO`
- [ ] The expo-sqlite shim keeps its async API and talks to the worker; the
      sqlite3 adapter is unchanged
- [ ] Without OPFS (feature-detected), the shim falls back to in-memory sql.js
      and the runtime reports it so the host can show a "cannot save" banner
- [ ] Confirm the browser floors (iOS Safari 16.4, Chrome Android 108,
      Firefox 111) against SQLite's docs and record them in the README

## Verification

`pnpm playground:smoke` on Chromium, Firefox and WebKit, plus a run whose init
script removes `navigator.storage.getDirectory` and reaches the fallback.
