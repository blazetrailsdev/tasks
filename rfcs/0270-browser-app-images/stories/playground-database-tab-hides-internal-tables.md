---
title: "Database tab opens on an app table and hides internal tables"
status: draft
updated: 2026-12-07
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Reported in the 2026-12-06 hands-on review of <https://blazetrails.dev/playground/> (new app "Trailhead" from the empty starter, scaffold + model generators, edits, console, Database tab, reload). The Database tab opens on `sqlar` (the playground's file store) and lists `trails_meta` next to the app's tables. Code: `packages/website/playground/src/host/main.ts`.

## Acceptance criteria

- [ ] Internal tables (`sqlar`, `trails_meta`, and other playground-owned tables) sit behind a "system" toggle
- [ ] The tab opens on the first app table (`schema_migrations` / `ar_internal_metadata` count as system too, or sort last)
