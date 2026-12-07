---
title: "Absolute links in the preview stay inside the app"
status: in-progress
updated: 2026-12-07
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11240
claim: "2026-12-07T19:43:56Z"
assignee: "playground-generate-dialog-groups-and-describes-generators"
blocked-by: null
closed-reason: null
---

## Context

Reported in the 2026-12-06 hands-on review of <https://blazetrails.dev/playground/> (new app "Trailhead" from the empty starter, scaffold + model generators, edits, console, Database tab, reload). A layout link `href="/"` navigates the preview iframe to the marketing homepage instead of the app root, while the path bar still shows the previous app path (`/trails/new`). `rootPath()` works. The preview lives under `/playground/preview/<id>/` (service worker + `packages/website/playground/src/host/main.ts`).

## Acceptance criteria

- [ ] Same-origin absolute links and form actions inside the preview resolve against the app root (rewrite or intercept)
- [ ] If the iframe does leave `/playground/preview/<id>/`, the host shows a "you left the app" notice with a way back, and the path bar never shows a stale path
- [ ] Smoke covers a `href="/"` click
