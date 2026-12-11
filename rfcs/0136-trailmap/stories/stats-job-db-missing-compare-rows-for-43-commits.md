---
title: "stats-job.db has no compare rows for 43 commits that stats.db holds (PR 10164-10929)"
status: draft
updated: 2026-12-11
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Measured on 2026-12-11 with `stats-job.db` attached to `stats.db`: 43 commits, PR 10164 to 10929,
have rows in `stats.db`'s `api_compare_stats` (2,677 rows) and none at all in `stats-job.db`'s
`api_compare_stats` or `api_compare_privates_stats`. None of the 43 has `test_compare_stats` rows
in `stats-job.db` either. Only one of them has a `raw_job_logs` row there and none is recorded in
`expired_job_logs`, so `StatsSyncJob` neither parsed these runs nor marked their logs gone, and
`MISSING_STATS_PREDICATE` (`lib/stats-sync/sync.ts:1205`) has no stored log to retry.

```sql
attach 'stats.db' as s;
select count(distinct a.merge_commit_sha), min(a.pr_number), max(a.pr_number)
from s.api_compare_stats a
where not exists (select 1 from api_compare_stats j where j.merge_commit_sha = a.merge_commit_sha);
```

The packages pages read `stats-job.db`, so their compare history has a hole across these commits.
The hyphenated-package backfill of 2026-12-09 left these commits alone on purpose: inserting only
part of a commit's package set would record a partial run as a full one.

## Acceptance criteria

- [ ] The cause is named: why the job fetched no comparison log for these 43 commits while the crontab sync did (candidate: the window between the seed from `stats.db` and the job's first runs, or the `latest` batch cap).
- [ ] The 43 commits have their full api-compare, privates and test-compare rows in `stats-job.db`, either refetched by the job or copied whole from `stats.db`, never a partial package set.
- [ ] The query above returns 0, and the same query over `test_compare_stats` returns 0.
- [ ] If the cause can recur, the job logs or mails when a merged commit's comparison run has neither a stored log nor an `expired_job_logs` row.

## Verification

```bash
sqlite3 -readonly ~/github/blazetrailsdev/stats-job.db "attach '$HOME/github/blazetrailsdev/stats.db' as s; select count(distinct a.merge_commit_sha) from s.api_compare_stats a where not exists (select 1 from api_compare_stats j where j.merge_commit_sha = a.merge_commit_sha)"
```
