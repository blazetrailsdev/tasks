---
title: "parity-stats-api-misplaced-new-format"
status: in-progress
updated: 2026-12-26
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps:
  - stats-feed-pinned-to-the-parsers-trailmap-runs
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11887
claim: "2026-12-26T13:29:25Z"
assignee: "parity-stats-api-misplaced-new-format"
blocked-by: null
closed-reason: null
---

**Repo: trailmap.** The PR lands there (`tasks done … --pr trailmap#N`).

## Context

`parseApiCompareFromLogs` in trailmap's `lib/stats-sync/sync.ts` (`:1014`) stores `misplaced: 0` (`:1066`) for every row in the current method-centric format (`reNew`). `api-compare/compare.ts` does print a misplaced count on those rows: `nokogiri  —  340/447 methods (76.1%)  |  files: 28/41  |  1 misplaced` (job 141628128390, in trails' fixture `packages/parity/test/sync-stats/fixtures/logs/main-141628128390.log`; turbo-rails 6, jwt 1). So `api_compare_stats.misplaced` has been 0 for every commit since the format changed, and so have the `api_compare_privates_stats` rows.

## Acceptance criteria

- [ ] `reNew` reads an optional `|  N misplaced` cell, and a row without one stays 0. No other value of a row changes.
- [ ] A test covers a row with the cell and one without, from the fixture above.
- [ ] trails' copy of the parser follows in the way `stats-feed-pinned-to-the-parsers-trailmap-runs` sets up, with the expectations of both `main-*` fixtures updated.
- [ ] The PR body says how to reparse the stored logs. That rewrites stored rows, so the operator approves it before it runs on the live database.
