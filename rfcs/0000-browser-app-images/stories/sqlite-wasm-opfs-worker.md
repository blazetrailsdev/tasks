---
title: "Run the runtime's SQLite in a worker on OPFS, with an in-memory fallback"
status: draft
updated: 2026-12-02
rfc: "0000-browser-app-images"
cluster: null
packages: ["browser-runtime"]
deps: []
deps-rfc: []
est-loc: 300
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

- [ ] A SQLite worker opens `apps/<id>.sqlite` on `opfs-sahpool`
- [ ] The expo-sqlite shim keeps its async API and talks to the worker; the
      sqlite3 adapter is unchanged
- [ ] Without OPFS (feature-detected), the shim falls back to in-memory sql.js
      and the runtime reports it so the host can show a "cannot save" banner
- [ ] Confirm the browser floors (iOS Safari 16.4, Chrome Android 108,
      Firefox 111) against SQLite's docs and record them in the README
