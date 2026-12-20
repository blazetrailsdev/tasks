---
title: "scoped-pg-lane-single-shard-timeout"
status: in-progress
updated: 2026-12-20
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11628
claim: "2026-12-20T17:20:51Z"
assignee: "ar-shard-queue-ambiguous-claim-skips-batch"
blocked-by: null
closed-reason: null
---

# Scoped PostgreSQL lane runs every dependent suite on one shard and times out

## Context

trails#11566 (a one-line export in `packages/actiontext/lib/plain-text-conversion.ts`) hit the 20-minute `timeout-minutes` of "Active Record PostgreSQL Tests (1)" (run 50413938042, job 155547862391) once it was marked ready.

- `scripts/ci/sql-lanes.mjs` `sqlLanes()` (around line 104) puts every SQL suite whose upstream closure includes a changed package into `ar_scope`. For an actiontext change that is 12 suites: actionmailbox, actiontext, activerecord-cli, activestorage, devise, geared-pagination, lexxy, pagy, solid-cable, solid-cache, solid-queue, turbo. `sqlite_only` is false.
- `scripts/ci/plan.mjs:548` `shards: (c) => (c.arScope ? [1] : FULL)`: any non-empty `ar_scope` collapses `postgres-tests` to a single shard, so all 12 scoped suites run serially on shard 1, together with the activerecord-cli E2E step.
- `.github/workflows/ci.yml` (`postgres-tests`, `timeout-minutes: 20`) was sized for one third of the core AR suite (the 3-way shard comment at that job).

The same `arScope ? [1] : FULL` shape is at `plan.mjs:531` (sqlite) and `plan.mjs:563` (mysql), so a wide scope can push those lanes toward their timeouts too.

## Acceptance criteria

- [ ] Measure the shard-1 wall time of the PostgreSQL lane for the actiontext scope above, and confirm whether the timeout is caused by the scope size and not by a hung test.
- [ ] A scoped SQL lane whose scope is wide enough to exceed its timeout gets split across shards, or its timeout is sized from measured durations (`ar-shard-durations.json`), so that a PR changing only `packages/actiontext` finishes "Active Record PostgreSQL Tests" within the timeout.
- [ ] `scripts/ci/plan.test.mjs` covers the sharding decision for a multi-suite `ar_scope`.
