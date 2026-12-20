---
title: "A routes reload in a playground tab evaluates the empty seated engine routes file"
status: in-progress
updated: 2026-12-20
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: 6
pr: trails#11639
claim: "2026-12-20T20:20:52Z"
assignee: "unread-rooms-system-test-misses-unread-mark"
blocked-by: null
closed-reason: null
---

## Context

`packages/browser-runtime/lib/main.ts` seats each engine's `config/routes.js`
(Active Storage, turbo) as an empty VFS file and registers the real module with
ruby-compat's `registerCompiledFiles` (trails#11556). On the first `rbFLoad` the
registered thunk runs. On a second load of the same path (a routes reload),
`loadIseqEval` (`packages/ruby-compat/lib/load.ts`) finds the path already
loaded and present in the VFS, skips the thunk, and evaluates the empty file,
so the reload drops every route the engine draws
(`vendor/rails/v8.1.4.1/activestorage/config/routes.rb`,
`vendor/turbo-rails/v2.0.23/config/routes.rb`). Chat runs with
`enableReloading = false`, so it is not reachable today, but `main.ts` seats
these for every app in the tab.

## Acceptance criteria

- A second `load` of a seated engine routes file in the tab draws the engine's
  routes again (Rails' `RoutesReloader#load_paths` reloads each path).
- Either the registered importer answers every load of the path, or the tab
  stops writing a placeholder file that answers a fresh load. Check which one
  `rbFLoad` supports before choosing.
- A test pins the reload: it fails on the current seating and passes after.
