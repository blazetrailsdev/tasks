---
title: "Stats sync: drain the check annotations backlog faster than jobs arrive"
status: draft
updated: 2026-12-14
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`lib/stats-sync/sync.ts:92` caps every `--latest` queue at `LATEST_BATCH = 50` rows an hour, 1,200 a day. trailmap#274 made checked-and-empty jobs leave the annotations queue (`syncCheckAnnotations`, the query around `lib/stats-sync/sync.ts:1088`), so older jobs can now be reached. The cap is still close to the rate new jobs arrive, and the queue is newest first.

Measured read-only in the live `stats-job.db` on 2026-12-14:

- 109,139 finished, non-skipped jobs have no annotation rows and no marker.
- About 1,035 new non-skipped jobs arrive a day (average since 2026-11-28), so about 165 slots a day are left for old jobs: nearly two years to drain. On busy days none are left.

The other queues do not need a higher cap: workflow runs drains in about 3.5 days. Each annotations row costs at least one GitHub call, against a 5,000 an hour limit the rest of the run shares.

`syncCheckAnnotations` and `syncWorkflowRuns` accept a `backfill` mode with no cap, but nothing calls it: `syncLatest` passes only `"latest"`. A one-off backfill therefore has no supported command (`stats-sync-reparse-mode-has-no-entry-point` covers only the reparse mode).

## Acceptance criteria

- The check annotations queue has its own cap, sized so it drains faster than jobs arrive (200 an hour clears the backlog measured above in about a month), and the other queues keep 50.
- The comment on `LATEST_BATCH` says why this queue differs.
- The "filled the N-row cap" log line prints the cap that queue actually uses.
- Either a documented command runs the `backfill` mode, honouring the rate-limit reserve and safe beside the hourly job, or the uncalled modes are removed.
- A test covers the annotations cap being separate from `LATEST_BATCH`.
