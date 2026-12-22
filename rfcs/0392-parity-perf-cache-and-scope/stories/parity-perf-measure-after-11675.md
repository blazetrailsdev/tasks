---
title: "Measure ts-api, rails-private and gate-phase targets on CI after trails#11675"
status: in-progress
updated: 2026-12-22
rfc: "0392-parity-perf-cache-and-scope"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 0
priority: 1
pr: trails#11712
claim: "2026-12-22T15:39:17Z"
assignee: "parity-perf-measure-after-11675"
blocked-by: null
closed-reason: null
---

## Context

trails#11675 fixed the CI causes named by `ts-api-shared-cache-misses-unchanged-packages-on-ci`, `eslint-cache-reuses-unchanged-files-across-commits` and `gate-phase-cpu-regressed-after-post-compare`:

- per-entry `shape` in `packages/parity/lib/shared-cache.ts` in place of the closure-wide `keyFor`;
- `BASE_INPUTS` in `packages/parity/lib/eslint-cache.ts` without the `packages/parity/lib` JSON ledgers;
- the `runNode` cache in `class-paths.ts`.

Their run-id targets can only be measured on `main` pushes after the merge. The first push after the merge misses every ts-api entry once, because the extractor source changed.

## Acceptance criteria

- [ ] On a `main` push changing one package (not the first after trails#11675), `ts-api` runs under 30s and `rails-private` under 15s, each cited with its run id.
- [ ] On a one-package PR, `ts-api` runs under 30s, cited with its run id.
- [ ] The gate phase (`API comparison (calls)` through `Class-path table gate`) is at least 60 CPU-seconds below run 50309740941.
- [ ] Any target missed has its cause named from the log, with a fix story filed.
