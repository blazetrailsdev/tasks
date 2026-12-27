---
title: "sidekiq: CI uploads parity-stats.v1.json"
status: draft
updated: 2026-12-27
rfc: "0444-sidekiq"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trailmap's stats sync reads a commit's compare stats from `parity-stats.v1.json` in its `parity-outputs-<sha>` artifact. `parity stats` writes that file (trails#11883, `packages/parity/lib/parity-stats.ts`), to `parity/output/comparison/` in a repository outside the monorepo. The Sidekiq repository's CI runs `parity comparison` and `parity marks` only, and pins `@blazetrails/parity` 0.1.0-alpha0.19.

Until the file is there, trailmap reads the numbers from the job log. That gives the API and test figures, but not the API privates or the call totals, and it cannot tell a change of coverage from a change of parity.

## Acceptance criteria

- [ ] The `Rails API/Test Comparison` job runs `parity stats` after the comparison, from a published `@blazetrails/parity` that has the command.
- [ ] A push run's `parity-outputs-<sha>` artifact holds `parity/output/comparison/parity-stats.v1.json`, and it validates against the package's `parity-stats.v1.schema.json`.
- [ ] The PR body gives the creation time of the first push run that uploads it, or says to read it after the merge: trailmap needs it as `statsSince`.
