---
title: "sqlite-wasm-opfs-firefox-smoke"
status: closed
updated: 2026-12-04
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps:
  - playground-smoke-firefox-service-worker-bypass
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "duplicate of playground-smoke-passes-on-firefox"
---

## Context

trails#11035 (sqlite-wasm-opfs-worker) moved the browser runtime's SQLite onto `@sqlite.org/sqlite-wasm`'s `opfs-sahpool` VFS in a worker (`packages/browser-runtime/lib/sqlite-worker.ts`, `lib/expo-sqlite-opfs.ts`). It passed `packages/website/playground/scripts/smoke.mjs` on Chromium and WebKit. Under Playwright Firefox the host page never logs anything and boot times out at `smoke.mjs:97`, and origin/main (2a609f988d) does the same, so the OPFS path was never exercised on Firefox.

## Acceptance criteria

- [ ] Find why `BROWSER=firefox node scripts/smoke.mjs` stalls before the host logs anything, on main, and fix it
- [ ] `pnpm playground:smoke` passes on Firefox, including "a second page on the same app boots on the holder's copy" and "a browser without OPFS runs on sql.js in memory and says so"
