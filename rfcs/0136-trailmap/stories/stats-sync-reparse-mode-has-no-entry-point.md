---
title: "stats-sync: the reparse mode has no entry point, so a parser fix cannot be backfilled"
status: draft
updated: 2026-12-11
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trailmap's `syncCompareStats` (`lib/stats-sync/sync.ts:1252-1256`) accepts a `"reparse"` mode that
drops `MISSING_STATS_PREDICATE` (`lib/stats-sync/sync.ts:1205`) so every stored `raw_job_logs` row
is parsed again. Nothing calls it: the only call site is `syncCompareStats("latest")` at
`lib/stats-sync/sync.ts:1780`, inside `syncLatest`. trails' copy reaches the same mode through
`pnpm stats:sync --reparse-logs` (`packages/parity/lib/sync-stats/sync.ts`, the `reparseLogs` arm
that calls `syncCompareStats("reparse")`).

So a parser fix cannot be backfilled into `stats-job.db` by the job's own code. Found on
2026-12-09: after trails#11288 widened the api-compare package pattern, `stats.db` was backfilled
with `--reparse-logs`, but `stats-job.db` held hyphenated api-compare packages only from PR 9815
on. The 4,284 earlier commits were repaired by copying 12,401 rows per table from `stats.db` with
hand-written SQL, which is the workaround this story removes. trailmap#269 fixed the remaining
pattern but has no way to apply it to stored logs either.

## Acceptance criteria

- [ ] A documented command (a `StatsSyncJob` argument, a rake task or a script) runs `syncCompareStats("reparse")` against `STATS_SYNC_DB` with no GitHub API calls.
- [ ] It reports how many job logs it parsed and how many rows it wrote per table.
- [ ] A test drives the entry point over a fixture database whose stored log holds a package the tables lack, and finds the row afterwards.
- [ ] `docs/deploy.md` names the command and says when to run it (after any change to a `parse*FromLogs` function).

## Verification

```bash
pnpm test test/lib/stats-sync
```
