---
title: "trailmap: the stats sync records no vendor bump history since it moved from trails"
status: draft
updated: 2026-12-17
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The nightly stats sync moved from trails (`packages/parity/lib/sync-stats/`,
whose cron line is now commented out) to trailmap's `StatsSyncJob`
(`config/recurring.yml:14`, `lib/stats-sync/sync.ts`). The bump-history half did
not move with it.

trails' `sync-stats/sync.ts` has `syncBumpHistory`, which reads
`vendor/*/bump-ledger/reports/*.json` from trails' `main` into
`vendor_bump_reports` and `vendor_bump_report_packages`, and writes each
commit's `bump-ledger rows:` line to `bump_ledger_stats`
(`bump-history-is-recorded-in-the-stats-db`, RFC 0191). At trailmap `86aaefb9`,
`app`, `lib` and `db` name none of those three tables, so the live sync records
no vendor bump report and no ledger burndown.

## Acceptance criteria

- [ ] `db/stats-sync-migrate` creates the three tables, and is a no-op on a
      database trails' sync already created them in.
- [ ] `StatsSyncJob` stores each bump report and each commit's ledger rows, and
      backfills what was missed since the move from the committed reports and
      the stored `raw_job_logs`.
- [ ] Tests cover a report, a ledger log line and a second run that adds nothing.
- [ ] If bump history is no longer wanted, close this as such instead and say so
      in the RFC 0191 story's place in trails' docs.
