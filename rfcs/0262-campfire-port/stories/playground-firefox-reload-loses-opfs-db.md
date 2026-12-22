---
title: "playground-firefox-reload-loses-opfs-db"
status: in-progress
updated: 2026-12-22
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11696
claim: "2026-12-21T22:19:34Z"
assignee: "playground-firefox-reload-loses-opfs-db"
blocked-by: null
closed-reason: null
---

# Firefox: a reloaded playground tab can lose chat's database to the starter image

## Context

In one of three full `BROWSER=firefox pnpm playground:smoke` runs (trails#11657), "chat keeps its messages after the app restarts in the tab" timed out after `page.reload()`. Five targeted reload probes did not reproduce it. Suspected cause, not confirmed: the old page's OPFS SAH-pool handles outlive `retried`'s 12 × 250 ms window (`packages/browser-runtime/lib/sqlite-worker.ts:101`, used by `installPool`). `openSqlite` (`packages/browser-runtime/lib/expo-sqlite-opfs.ts`) then falls back to `askHolder` / the starter image, which does not hold the new message.

## Acceptance criteria

- Confirm or rule out the handle-release race on Firefox reload, and fix it so a reloaded tab reopens its own OPFS database.
- The smoke's chat restart step passes repeatedly on Firefox.
