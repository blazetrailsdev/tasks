---
title: "Routes page fits the preview and source locations open the editor"
status: in-progress
updated: 2026-12-07
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#11240
claim: "2026-12-07T19:43:56Z"
assignee: "playground-generate-dialog-groups-and-describes-generators"
blocked-by: null
closed-reason: null
---

## Context

Reported in the 2026-12-06 hands-on review of <https://blazetrails.dev/playground/> (new app "Trailhead" from the empty starter, scaffold + model generators, edits, console, Database tab, reload). The Routes page (`/trails/info/routes`) is very small in the preview pane, and "Source Location" (`/config/routes.ts:3`) is plain text.

## Acceptance criteria

- [ ] The routes page is readable at preview-pane widths
- [ ] In the playground, a source location opens that file and line in the editor (host message from the preview; the routes view itself stays faithful)
