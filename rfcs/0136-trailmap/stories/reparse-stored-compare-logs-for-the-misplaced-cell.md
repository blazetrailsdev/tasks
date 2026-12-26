---
title: "reparse-stored-compare-logs-for-the-misplaced-cell"
status: draft
updated: 2026-12-26
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Since trailmap#295 `parseApiCompareFromLogs` (`lib/stats-sync/parse-api-compare.ts:14`) reads the `| N misplaced` cell. Rows synced before it still hold `misplaced = 0` in `api_compare_stats`. In a read-only sample of 1,795 stored logs, every sampled one from 2026-05 on had a nonzero count the table lacks.

`syncCompareStats("reparse")` (`lib/stats-sync/sync.ts:1136`) rewrites the rows from the stored logs with no GitHub call. It upserts every compare table, so it needs the operator's approval before it runs on the live `stats-job.db`. The commands are in the trailmap#295 body, "Stored logs, before and after". On a scratch copy of four logs it changed `misplaced` only.

## Acceptance criteria

- The operator has approved the run, or this closes with their refusal.
- `stats-job.db` is backed up and the `StatsSyncJob` worker is stopped before the run, then started again.
- After it, a commit from 2026-05 or later shows its logged `misplaced` count, and no other `api_compare_stats` or `test_compare_stats` column has changed against the backup.
