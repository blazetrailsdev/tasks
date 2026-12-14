---
title: "Stats sync: refetch runs stored while still in progress"
status: draft
updated: 2026-12-14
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

`syncWorkflowRuns` (`lib/stats-sync/sync.ts:822`) selects a merge commit only when it has no stored run, or a stored run with no jobs (`HAVING COUNT(wj.id) = 0`, line 834). A run fetched while still in progress, after GitHub has listed some of its jobs, has jobs stored, so its commit leaves the queue and is never fetched again. Its run status, job conclusions and steps stay as they were at that moment.

Later stages read only finished jobs (`wj.conclusion IS NOT NULL`, `lib/stats-sync/sync.ts:1088` and `:1159`; `wr.conclusion IS NOT NULL`, `:1547`), so the missing conclusions also cost those commits their annotations, job logs, compare stats and package summaries.

Measured read-only in the live `stats-job.db` on 2026-12-14: 270 runs with jobs have a status other than `completed`, the oldest from April 2026. 3,015 jobs have no conclusion, 109 of them `Rails API/Test Comparison`, the job the parity charts are parsed from.

This predates trailmap#274, which left it alone. That PR's `checked_merge_commits` marker is written only when every returned run has completed, so it does not hide these commits.

`stats-job-db-missing-compare-rows-for-43-commits` asks why compare rows are missing. Of the 43 commits its query returns, 43 have a stored unfinished run with jobs, and 41 a comparison job with no conclusion.

## Acceptance criteria

- A commit with a stored run whose status is not `completed` stays in, or returns to, the workflow runs queue until the run is stored as completed.
- The 270 runs already stored this way are picked up by the same query, with no manual step.
- A run GitHub itself never finishes (#6155's run 31118219382 has been queued since August 2026) cannot accumulate enough rows to fill the cap.
- A test stores a run in progress with one job, completes it on the next fetch, and finds the run and job updated; it fails without the fix.
- `EXPLAIN QUERY PLAN` on the new query shows no full scan of `workflow_jobs`.
