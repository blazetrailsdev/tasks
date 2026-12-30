---
title: "sqlite-mem-shard-runs-out-of-its-20-minutes"
status: in-progress
updated: 2026-12-29
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12044
claim: "2026-12-29T23:15:45Z"
assignee: "ar-shard-queue-goes-static-when-rate-limit-reset-is-far"
blocked-by: null
closed-reason: null
---

## Context

"Active Record SQLite :memory: Tests" (`.github/workflows/ci.yml:1643`) splits its suites in two with
vitest's `--shard=N/2` (`ci.yml:1665`), which balances by file count and not by time, under
`timeout-minutes: 20` (`ci.yml:1647`). The lane blocks a release PR.

On release PR #11982 shard 2 was cancelled at the limit (job 161853130977, run 52331860985): 725 test
files had passed, none had failed, and files were still finishing in the last second, so it was slow and
not hung. Shard 1 of the same run took 14m19s. Earlier runs on `main`: 14m21s and 14m34s (2026-12-26),
18m29s and 15m00s (2026-12-25).

The slowest files in the cancelled shard were `solid-queue`'s `concurrency-controls.test.ts` (89s),
`fork-supervisor.test.ts` (89s) and `puma/plugin-fork.test.ts` (42s).

## Acceptance criteria

- The slowest shard of the lane finishes with at least 5 minutes left of its limit, shown by a CI run
  with the `run-sqlite-mem` label.
- This comes from more shards or a split by duration, not from a higher `timeout-minutes` or fewer tests.
