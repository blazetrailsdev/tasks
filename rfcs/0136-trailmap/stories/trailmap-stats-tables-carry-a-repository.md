---
title: "trailmap: the stats tables record which repository a row came from"
status: in-progress
updated: 2026-12-26
rfc: "0136-trailmap"
cluster: null
packages: [activerecord]
deps: []
deps-rfc: []
est-loc: 600
priority: null
pr: trailmap#297
claim: "2026-12-26T20:20:52Z"
assignee: "trailmap-stats-tables-carry-a-repository"
blocked-by: null
closed-reason: null
---

## Context

Two repositories will soon produce parity numbers: trails and the LGPL Sidekiq port. The stats schema can hold only one. `pull_requests` has the bare PR `number` as its primary key (`db/stats-sync-migrate/20261031000001_create_stats_sync_tables.ts`), and the other PR tables key on `pr_number`. Syncing `sidekiq#12` would **overwrite** `trails#12`.

`package_tag_sites`, `package_skip_tests` and `claude_md_sections` hold the latest commit only and are replaced on each sync, so a Sidekiq commit would delete every trails row.

`STATS_DB` is also read by ringo: `/graphs/parity`, `/graphs/velocity` and session cost.

## Acceptance criteria

- [ ] Every table keyed by a PR number, or holding only the latest commit, has a `repository` column in its key. Existing rows become `blazetrailsdev/trails`.
- [ ] Replacing the latest-only rows is scoped to one repository.
- [ ] Joins on `pr_number` also match the repository.
- [ ] The migration is tested on a copy of the real database: row counts per table are unchanged, and the time it takes is in the PR.
- [ ] ringo's existing queries return the same results on the migrated database, or the PR names each query that must change first.
- [ ] The Rails twin (`rails/`) reads the same schema.
