---
title: "File tree is resizable and shows full names"
status: done
updated: 2026-12-07
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11218
claim: "2026-12-07T04:11:39Z"
assignee: "playground-file-tree-full-names"
blocked-by: null
closed-reason: null
---

## Context

Reported in the 2026-12-06 hands-on review of <https://blazetrails.dev/playground/> (new app "Trailhead" from the empty starter, scaffold + model generators, edits, console, Database tab, reload). File names are truncated in the tree (`application-controlle…`, `20261122000000_create…`). Code: `packages/website/playground/src/host/main.ts`, `packages/website/playground/index.html`.

## Acceptance criteria

- [ ] The file tree is resizable (width persisted) and wider by default
- [ ] Each entry has a `title` tooltip with the full path
