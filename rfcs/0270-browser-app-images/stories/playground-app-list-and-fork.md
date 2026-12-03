---
title: "The playground lists apps and forks them"
status: in-progress
updated: 2026-12-03
rfc: "0270-browser-app-images"
cluster: null
packages: ["website"]
deps: [editor-writes-through-the-runtime]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11052
claim: "2026-12-03T14:56:54Z"
assignee: "editor-writes-through-the-runtime"
blocked-by: null
closed-reason: null
---

## Context

`packages/website/playground/src/host/main.ts` has a two-entry `EXAMPLES`
picker. Under the RFC the starters are images and each app is its own OPFS
file.

## Acceptance criteria

- [ ] The app list lives in the `apps` pool's
      `apps(id, name, starter, forked_from, created_at)` table and replaces the
      picker; the `blog` and `library` apps installed before it ships are
      listed under those ids
- [ ] "New app" adds a row and installs a starter into a new pool
- [ ] **Fork** copies the file to a new id with its data (the default)
- [ ] **Fork code only** makes the same copy and sets `trails_meta`'s
      `seed_pending`, which the runtime acts on at the fork's first boot
- [ ] Both write `forked_from` and `forked_hash` (the RFC's SHA-256 over
      `sqlar`) into `trails_meta`
- [ ] Rename an app; delete removes its `apps` row and its pool (`removeVfs`)
- [ ] Fork is reachable on a phone, which shows no editor

## Verification

A smoke step creates an app, edits a file, forks it both ways and reloads: the
full fork has the edit and the rows, and the code-only fork has the edit and
the same rows, ids included, as a freshly created app.
