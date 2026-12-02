---
title: "The playground lists apps and forks them"
status: draft
updated: 2026-12-02
rfc: "0000-browser-app-images"
cluster: null
packages: ["website"]
deps: [editor-writes-through-the-runtime]
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/website/playground/src/host/main.ts` has a two-entry `EXAMPLES`
picker. Under the RFC the starters are images and each app is its own OPFS
file.

## Acceptance criteria

- [ ] An app list replaces the picker; "New app" copies a starter image
- [ ] **Fork** copies the file to a new id with its data (the default)
- [ ] **Fork code only** keeps `trails_files`, the schema and
      `schema_migrations`, empties the app's tables and reruns `db:seed`
- [ ] Both write `forked_from` and the parent's content hash into `trails_meta`
- [ ] Rename and delete an app; the two-tab owner rule holds per app
- [ ] Fork is reachable on a phone, which shows no editor
