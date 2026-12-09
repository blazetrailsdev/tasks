---
title: "parity-stats-api-misplaced-new-format"
status: draft
updated: 2026-12-09
rfc: "0285-parity-rearchitecture"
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

`parseApiCompareFromLogs` (`packages/parity/lib/sync-stats/parse-api-compare.ts`) stores `misplaced: 0` for every row in the current method-centric format (`reNew`). `api-compare/compare.ts` does print a misplaced count on those rows: `nokogiri  —  340/447 methods (76.1%)  |  files: 28/41  |  1 misplaced` (job 141628128390, in the fixture `packages/parity/test/sync-stats/fixtures/logs/main-141628128390.log`; turbo-rails 6, jwt 1). So `api_compare_stats.misplaced` has been 0 for every commit since the format changed, both for these packages and for the `api_compare_privates_stats` rows.

## Acceptance criteria

- [ ] `reNew` reads an optional `|  N misplaced` cell, and a row without one stays 0.
- [ ] The contract expectations for both `main-*` fixtures are updated, with the changed rows read against the log.
- [ ] The PR body says to run `pnpm stats:sync --reparse-logs` to backfill.
