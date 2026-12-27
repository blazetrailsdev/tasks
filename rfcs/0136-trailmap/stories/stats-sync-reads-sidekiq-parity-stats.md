---
title: "trailmap: the stats sync reads Sidekiq's parity-stats.v1.json"
status: draft
updated: 2026-12-27
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`lib/stats-sync/repository-layout.ts` says where each repository's CI leaves what the stats sync reads. The Sidekiq repository uses the default layout, whose `statsSince` is `null`, so its compare stats come from job logs. `sidekiq-ci-uploads-parity-stats` makes its CI upload `parity-stats.v1.json`.

`parity comparison` is one CI step that `classifyCompareStep` does not recognise, so the sync reads the whole log. It stores no `compare_logs` rows for those commits, so each run parses the newest 50 of them again.

## Acceptance criteria

- [ ] The Sidekiq repository has a layout of its own with `statsSince` set to the creation time of the first push run that uploaded the file.
- [ ] After a sync, a Sidekiq commit from that run on has `run_coverage`, `api_compare_privates_stats` and `api_calls_stats` rows, and no commit is left `unread`.
- [ ] A Sidekiq commit from before that run keeps the figures read from its log.
