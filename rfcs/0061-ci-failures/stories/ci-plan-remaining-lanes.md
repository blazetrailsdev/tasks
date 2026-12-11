---
title: "ci-plan-remaining-lanes"
status: in-progress
updated: 2026-12-11
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 1
pr: trails#11345
claim: "2026-12-11T01:00:54Z"
assignee: "ci-plan-remaining-lanes"
blocked-by: null
closed-reason: null
---

## Context

Builds on trails#11334, which added `scripts/ci/plan.mjs` and a `plan` job. `plan()` turns the `changes` outputs and the event into `lanes`, keyed by ci.yml job id. A planned job gates on `fromJSON(needs.plan.outputs.lanes)['<job>'].run`, takes `strategy.matrix` from `.matrix`, and the `CI` aggregator accepts its skip exactly when the plan says `run == false` (one generic `jq` check before the `case`). `scripts/ci-suite-coverage.test.ts` reads a planned `if:` through `LANES[job].gate` / `.disabled`. Line refs are ci.yml on main at 249ab5d80c (before #11334).

Convert every job that still reads `needs.changes.outputs.*` in its `if:`: `unit-tests` (:1128, `unit_shards` / `unit_packages`), `leaf-tests` (:1230), `virtualized-dx-type-tests` (:1020), `trails-tsc-tests` (:1805), `standalone-ar-install` (:1835), `activestorage-cloud-tests` (:2081, `sat_lanes` + `ar_scope`), `website` (:2554), `rails-comparison` / `-scoped`, `schema-parity-*`, `query-parity-*`, `papers`, `quickstart`, `promise-counts`. This story may split into several PRs; if so, file the remainder as further stories under this RFC.

## Acceptance criteria

- Each listed job has an entry in `LANES` (`scripts/ci/plan.mjs`), and its ci.yml `if:` and `matrix:` read the plan. Every hand-written condition is moved into the lane's `run`, with the same semantics.
- Its arm in the `ci` aggregator `case` is deleted, along with any `*_NOT_REQUIRED` env var that only that arm used.
- `scripts/ci/plan.test.mjs` pins the lane for: a ready PR, a draft PR, push, schedule/dispatch, and each opt-in label. The PR body has a before/after table for sample changesets showing an identical lane selection.
- Every `ci-suite-coverage.test.ts` assertion on the old `if:` text is rewritten to assert on `plan()`, and the suite stays green.
- The gate regex in `changes` stays, because other jobs or tests may still read it. Its deletion is `ci-plan-delete-dead-changes-regexes`.
- One PR, branched from main, not stacked.
