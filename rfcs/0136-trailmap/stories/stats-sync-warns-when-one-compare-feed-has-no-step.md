---
title: "stats-sync-warns-when-one-compare-feed-has-no-step"
status: draft
updated: 2026-12-26
rfc: "0136-trailmap"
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

`syncCompareStats` (`lib/stats-sync/sync.ts:1212` and `:1244`) parses the test and api feeds from their own step, and from the whole log when that step is not recognised. Since trailmap#295 it warns only when a log has no recognised step at all. If one of the two commands is renamed while the other is still recognised, that feed reads the whole log with no warning. For api, a later `--privates` table can then overwrite the public rows, because rows are keyed by package.

Found in review of trailmap#295 (finding 4); the story behind that PR asked for the fallback, so it was left.

## Acceptance criteria

- A log with a recognised `test_compare` step and no `api_compare` step, or the reverse, prints a warning naming the missing feed, and the run's summary counts it.
- A test covers each direction, and one where a privates table follows the public one.
