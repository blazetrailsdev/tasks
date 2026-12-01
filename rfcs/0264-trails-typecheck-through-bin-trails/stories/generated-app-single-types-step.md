---
title: "App templates use one types build step and one Procfile watcher"
status: ready
updated: 2026-12-01
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: one-cli
packages: [trailties]
deps: [trails-build-typechecks-and-builds-views-once]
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

- [ ] `build` runs `trails build && cp -R bin dist/`, and `prepare` no longer
      builds views.
- [ ] `Procfile.dev` runs `types: bin/trails build --watch`.
- [ ] `README.md.tt`'s deploy note names `bin/trails build`.
- [ ] Generator tests and snapshots are updated.
- [ ] A generated app's `.trails/views` output is unchanged.
- [ ] No generated script or Procfile line names a trails-tsc bin.
