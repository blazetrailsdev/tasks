---
title: "Generator output links to the route it added"
status: in-progress
updated: 2026-12-07
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11240
claim: "2026-12-07T19:43:56Z"
assignee: "playground-generate-dialog-groups-and-describes-generators"
blocked-by: null
closed-reason: null
---

## Context

Reported in the 2026-12-06 hands-on review of <https://blazetrails.dev/playground/> (new app "Trailhead" from the empty starter, scaffold + model generators, edits, console, Database tab, reload). After `generate scaffold Trail` the preview stays on the welcome page ("Click Generate… then point config/routes.ts at it"). Generator flow: `packages/website/playground/src/host/generate.ts`.

## Acceptance criteria

- [ ] After a scaffold/resource/controller generate, the output offers an "Open /trails" link (or the preview navigates there)
- [ ] The link uses the routes the generator added, not a guessed path
