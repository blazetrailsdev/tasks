---
title: "ci-plan-actioncable-lanes"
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
claim: "2026-12-11T01:00:46Z"
assignee: "ci-plan-actioncable-lanes"
blocked-by: null
closed-reason: null
---

## Context

Builds on trails#11334, which added `scripts/ci/plan.mjs` and a `plan` job. `plan()` turns the `changes` outputs and the event into `lanes`, keyed by ci.yml job id. A planned job gates on `fromJSON(needs.plan.outputs.lanes)['<job>'].run`, takes `strategy.matrix` from `.matrix`, and the `CI` aggregator accepts its skip exactly when the plan says `run == false` (one generic `jq` check before the `case`). `scripts/ci-suite-coverage.test.ts` reads a planned `if:` through `LANES[job].gate` / `.disabled`. Line refs are ci.yml on main at 249ab5d80c (before #11334).

Convert `actioncable-redis-tests` (ci.yml:2173) and `actioncable-postgres-tests` (:2221). They gate on `ACTIONCABLE_PKGS_RE` (ci.yml:144, set_gate :324) and on `sat_lanes` from `scripts/ci/pr-lanes.sh`. The aggregator arm reads `ACTIONCABLE_AFFECTED` / `sat actioncable`.

## Acceptance criteria

- Each listed job has an entry in `LANES` (`scripts/ci/plan.mjs`), and its ci.yml `if:` and `matrix:` read the plan. Every hand-written condition is moved into the lane's `run`, with the same semantics.
- Its arm in the `ci` aggregator `case` is deleted, along with any `*_NOT_REQUIRED` env var that only that arm used.
- `scripts/ci/plan.test.mjs` pins the lane for: a ready PR, a draft PR, push, schedule/dispatch, and each opt-in label. The PR body has a before/after table for sample changesets showing an identical lane selection.
- Every `ci-suite-coverage.test.ts` assertion on the old `if:` text is rewritten to assert on `plan()`, and the suite stays green.
- The gate regex in `changes` stays, because other jobs or tests may still read it. Its deletion is `ci-plan-delete-dead-changes-regexes`.
- One PR, branched from main, not stacked.
