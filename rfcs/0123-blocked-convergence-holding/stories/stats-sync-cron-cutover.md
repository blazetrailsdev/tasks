---
title: "Cut the stats sync over from the crontab to StatsSyncJob"
status: blocked
updated: 2026-11-07
rfc: "0123-blocked-convergence-holding"
cluster: null
packages: [activejob]
deps:
  - repoint-ringo-at-stats-job-db
  - stats-sync-job-matches-the-crontab-database
deps-rfc: []
est-loc: 100
priority: null
pr: null
claim: "2026-11-01T14:56:30Z"
assignee: "attribute-rejects-a-name-that-shadows-base"
blocked-by: "Waits on the trial comparison (stats-sync-job-matches-the-crontab-database, now ready: worker=1 and stats-job.db syncing nightly). --refresh, --missing and --local-reviews-only still have no home"
closed-reason: null
---

After the trial, compare stats-job.db with stats.db, remove the crontab entry, and point STATS_SYNC_DB and STATS_SYNC_LOG at the real files. Confirm --refresh, --missing and --local-reviews-only have a home: the job ports only --latest.

## Re-checked 2026-12-14

The crontab entry is commented out, and btwhooks' `STATS_DB` and `STATS_SYNC_LOG` name the job's files.

What is left:

- `--refresh`, `--missing` and `--local-reviews-only` still have no home. `lib/stats-sync/sync.ts` keeps its `"refresh"` and `"backfill"` modes, but only `syncLatest` is exported as a run. Give them an entry point or delete the modes.
- `docs/deploy.md` still describes the crontab as running beside the job.
