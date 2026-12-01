---
title: "App templates use one types build step and one Procfile watcher"
status: draft
updated: 2026-11-30
rfc: "0000-trails-tsc-one-cli"
cluster: one-cli
packages: [trailties]
deps: [trails-tsc-build-and-dev-subcommands]
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

Files to change:

- `trailties/lib/generators/trails/app/templates/package.json.tt`: today
  `build: trails-tsc --schema db/schema.ts …` and
  `prepare: trails-tsc-views build --views app/views`.
- `Procfile.dev.tt`: `views: … trails-tsc-views dev`.
- `README.md.tt`: the deploy note.

## Acceptance criteria

- [ ] `build` runs `trails-tsc build --schema db/schema.ts`, and `prepare` no
      longer builds views.
- [ ] `Procfile.dev` runs `types: <pm> exec trails-tsc dev --schema db/schema.ts`.
- [ ] Generator tests and snapshots are updated.
- [ ] A generated app's `.trails/views` output is unchanged.
