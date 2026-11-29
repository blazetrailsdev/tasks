---
title: "generated-app-scaffold-views-need-prepare-rerun"
status: in-progress
updated: 2026-11-29
rfc: "0252-bun-runtime-support"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 4
pr: trails#10916
claim: "2026-11-29T21:28:38Z"
assignee: "generated-app-scaffold-views-need-prepare-rerun"
blocked-by: null
closed-reason: null
---

## Context

In a generated app (`trails new`), `trails generate scaffold Post title:string` writes `app/views/posts/*.html.tse`, but `.trails/views/posts/*.html.tse.js` is only produced by the app's `prepare` script (`trails-tsc-views build --views app/views`), which ran at install. `trails server` (Node or Bun) then answers `GET /posts` with 500 `LoadError (cannot load such file -- .trails/views/posts/index.html.tse.js)` until `pnpm run prepare` is re-run. Found by `scripts/bun-generated-app-smoke.sh`, which re-runs `prepare` after the scaffold as a workaround.

## Acceptance criteria

- [ ] A view written by a generator renders in development without a manual `prepare` re-run (compile on demand, or the generator compiles what it writes).
- [ ] `scripts/bun-generated-app-smoke.sh` drops its `pnpm run prepare` line.
