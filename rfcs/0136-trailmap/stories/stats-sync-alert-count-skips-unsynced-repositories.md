---
title: "trailmap: a run that skips a repository does not restart its failure count"
status: draft
updated: 2026-12-27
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

`StatsSyncJob` mails on the third failed run in a row of each repository (trailmap#302). `consecutiveFailedRuns` in `app/jobs/stats-sync-job.ts` reads a run's `[cron-wrapper] stats sync failed` line, which names the repositories that stopped, and takes any other repository as finished in that run.

A run that GitHub refuses for its rate ends early (`syncLatest`, `lib/stats-sync/sync.ts`): the repositories still waiting are not synced, and only a `[sync-stats] ... not synced this run: ...` line says so. The job counts them as finished, which restarts their count. A broken repository's mail then comes later than its third failed run, or a second time for the same outage.

The two files also hold separate copies of the pattern that recognises a rate-limit error: `RATE_LIMIT_RE` in `sync.ts`, and one inline in `perform`.

## Acceptance criteria

- [ ] A run in which a repository had no turn neither adds to nor restarts its count of failed runs, with a test over two repositories.
- [ ] `RATE_LIMIT_RE` is defined once and used by both files.
