---
title: "class-paths-check-warm-run-reuses-results"
status: in-progress
updated: 2026-12-21
rfc: "0392-parity-perf-cache-and-scope"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 4
pr: trails#11675
claim: "2026-12-21T16:25:32Z"
assignee: "ts-api-shared-cache-misses-unchanged-packages-on-ci"
blocked-by: null
closed-reason: null
---

## Context

`parity-perf-speed-test-after-rollout` timed local `pnpm parity:class-paths:check` on a 24-core machine: 57s on the first run and 63s on a second run of the same tree, against the 547s baseline and the < 60s target. The second run is no faster, so the memoization `class-paths-residue-check-memoized-and-parallel` added (`packages/parity/lib/api-compare/class-paths.ts`) does not persist between runs; user time is about 6m30s, so the parallel work itself is the cost. On CI the `class-paths` task ran 116.3s (run 50672447778) against 264.5s before (run 50309740941).

## Acceptance criteria

- [ ] A second `class-paths --check` on an unchanged tree reuses the first run's results and runs well under 60s locally.
- [ ] A cold local run is under 60s on a 24-core machine, measured twice.
