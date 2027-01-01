---
title: "mariadb-prepared-statements-shard-runs-out-of-its-20-minutes"
status: draft
updated: 2027-01-01
rfc: "0061-ci-failures"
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

"Active Record MariaDB Tests (prepared statements) (2)"
(`.github/workflows/ci.yml:2623`) was canceled at its 20-minute limit in
attempt 4 of the release CI run on trails#12174, with no failing test in the log:
<https://github.com/blazetrailsdev/trails/actions/runs/53179877854/job/164713580931>. That turned the required `CI` check red.

The same commit took, per attempt:

| Attempt | Duration | Result   |
| ------- | -------- | -------- |
| 1       | 12m37s   | success  |
| 2       | 14m59s   | success  |
| 4       | 20m18s   | canceled |
| 5       | 19m46s   | success  |

In attempt 4 the Active Record group had passed (203 files, 20:09:51) and a
later group of `scripts/ci/ar-shard-queue.mts 2/3` was still running when the job
was canceled at 20:13:40. `sqlite-mem-shard-runs-out-of-its-20-minutes` is the
same symptom in the SQLite :memory: lane.

## Acceptance criteria

- What the shard spends its time on is measured from the job logs, including why
  the same commit varies from 12 to 20 minutes.
- The slowest prepared-statements shard finishes with a clear margin under its
  limit on a slow runner, by rebalancing shards or making the work cheaper.
- No suite the lane runs today is dropped.
