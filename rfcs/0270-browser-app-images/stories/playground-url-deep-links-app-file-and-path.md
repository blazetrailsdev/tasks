---
title: "URL hash deep-links the app, file and preview path"
status: draft
updated: 2026-12-07
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Reported in the 2026-12-06 hands-on review of <https://blazetrails.dev/playground/> (new app "Trailhead" from the empty starter, scaffold + model generators, edits, console, Database tab, reload). The URL stays `/playground/` whatever app, file or preview path is open; after reload the editor reopens `application-controller.ts` and the preview resets to `/`. Code: `packages/website/playground/src/host/main.ts`, `storage.ts`.

## Acceptance criteria

- [ ] The URL hash reflects the open app, file (and line, optional) and preview path
- [ ] Reload restores all three; opening a shared URL opens that app/file/path when the app exists locally
- [ ] Back/forward move between preview paths
