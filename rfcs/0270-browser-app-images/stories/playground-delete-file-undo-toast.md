---
title: "Deleting a file offers an undo"
status: in-progress
updated: 2026-12-28
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11992
claim: "2026-12-28T19:08:15Z"
assignee: "playground-delete-file-undo-toast"
blocked-by: null
closed-reason: null
---

## Context

Reported in the 2026-12-06 hands-on review of <https://blazetrails.dev/playground/> (new app "Trailhead" from the empty starter, scaffold + model generators, edits, console, Database tab, reload). Deleting a file asks for confirmation (`askToConfirm`, `packages/website/playground/src/host/main.ts`) but cannot be undone.

## Acceptance criteria

- [ ] After a delete, a short-lived "Undo" toast restores the file's content and path
- [ ] Undo restarts the app as a normal edit would
