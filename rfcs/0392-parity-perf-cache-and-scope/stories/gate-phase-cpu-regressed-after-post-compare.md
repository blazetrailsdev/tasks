---
title: "gate-phase-cpu-regressed-after-post-compare"
status: in-progress
updated: 2026-12-21
rfc: "0392-parity-perf-cache-and-scope"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 2
pr: trails#11675
claim: "2026-12-21T16:25:32Z"
assignee: "ts-api-shared-cache-misses-unchanged-packages-on-ci"
blocked-by: null
closed-reason: null
---

## Context

`parity-perf-speed-test-after-rollout` timed the gate phase of the whole-surface `Rails API/Test Comparison` job: the steps between `API comparison (calls)` and `Class-path table gate`. Before (run 50309740941, 2026-12-18) it spanned 58s of wall time; after (run 50672447778, 2026-12-20) it spans 97s. The `Post-compare gates` step (`packages/parity/lib/api-compare/post-compare-gates.ts`) takes 47s and `Receipt audit gate` went from 20s to 40s. The RFC target was -60 CPU-seconds against the pre-change gate phase, so the phase moved the wrong way.

## Acceptance criteria

- [ ] The gate phase's CPU-seconds on a whole-surface run are measured before and after, with run ids.
- [ ] The cause of the `Receipt audit gate` doubling and the 47s `Post-compare gates` step is named.
- [ ] The gate phase is at least 60 CPU-seconds below the 2026-12-18 baseline (run 50309740941).
