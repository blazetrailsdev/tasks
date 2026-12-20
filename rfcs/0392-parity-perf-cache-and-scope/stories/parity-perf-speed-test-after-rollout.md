---
title: "parity-perf-speed-test-after-rollout"
status: done
updated: 2026-12-20
rfc: "0392-parity-perf-cache-and-scope"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 3
pr: null
claim: "2026-12-20T20:36:24Z"
assignee: "parity-stats-keep-full-data-after-scoping"
blocked-by: null
closed-reason: null
---

## Context

The RFC's Verification table (`rfcs/0392-parity-perf-cache-and-scope/README.md`) sets before/target numbers from 2026-12-18 (CI run 50309740941 and a local 24-core run). Every implementation story is done (trails#11554, trails#11560, trails#11562, trails#11573, trails#11579), but no one has measured the result against those baselines.

## Acceptance criteria

- [ ] Each row of the Verification table is measured again on current trails `main` and the numbers are recorded with their run ids: local `class-paths --check` wall time, CI `ts-api` task on a one-package PR (warm cache), gate-phase CPU-seconds on a whole-surface run, warm CI `rails-private` task, units rerun after a parity test-only edit, and the comparison job on a one-package PR.
- [ ] The whole-surface `Rails API/Test Comparison` job on a `main` push is timed against the 644s baseline, and the critical path is named again.
- [ ] The results are added to the RFC's Verification section in an "after" column.
- [ ] Any row that misses its target gets a follow-up story in this RFC naming the new hot spot.
