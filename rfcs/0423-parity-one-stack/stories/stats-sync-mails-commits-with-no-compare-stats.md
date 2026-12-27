---
title: "stats-sync-mails-commits-with-no-compare-stats"
status: in-progress
updated: 2026-12-27
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trailmap#300
claim: "2026-12-27T02:38:34Z"
assignee: "mark-readers-accept-a-row-of-the-wrong-shape"
blocked-by: null
closed-reason: null
---

**Repo: trailmap.** The PR lands there (`tasks done … --pr trailmap#N`).

## Context

From trails#11883 on, `syncParityOutputs` (trailmap `lib/stats-sync/sync.ts`) reads a commit's compare stats
only from `parity-stats.v1.json`. When the full job succeeded and the artifact or file is missing, or the file is
not v1, `reportUnreadStats` writes `[sync-stats] no compare stats for PR #N (<sha>), will be retried: <problem>` to
the console and `STATS_SYNC_LOG`, and the next run retries it. Nothing mails the operator, so a format change or
a broken upload step stops the parity series with only log lines to show for it.

`app/jobs/stats-sync-job.ts` already mails the two similar cases: `StatsSyncMailer.summarylessArtifacts` (`:167`)
and `StatsSyncMailer.missingCompareData` (`:196`). The new mail was written with `stats-sync-reads-parity-stats-artifact`
and left out for the LOC ceiling.

## Acceptance criteria

- [ ] A sync run that leaves a commit unread mails the operator the PR, sha and problem of each one, through `StatsSyncMailer`.
- [ ] A commit already mailed about for the same problem is not mailed again by each hourly run.
- [ ] A mail that cannot be sent does not fail the sync, and is noted in the log as the other two are.
- [ ] A job test covers a run with an unread commit, a repeat of it, and a run with none.
