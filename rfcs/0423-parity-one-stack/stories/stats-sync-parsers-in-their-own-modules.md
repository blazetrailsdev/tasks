---
title: "trailmap: the stats sync's log parsers and step reader are modules without a database import"
status: done
updated: 2026-12-25
rfc: "0423-parity-one-stack"
cluster: stats
packages: [parity]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trailmap#292
claim: "2026-12-25T00:14:33Z"
assignee: "parity-perf-measure-after-11780"
blocked-by: null
closed-reason: null
---

**Repo: trailmap.** The PR lands there (`tasks done … --pr trailmap#N`).

## Context

`stats-feed-pinned-to-the-parsers-trailmap-runs` tests trails' CI job against the parsers trailmap runs,
which needs them as files that load without a database. Three already are:
`lib/stats-sync/classify-compare-step.ts`, `parse-test-compare.ts` and `parse-call-summaries.ts`. The rest is
inside `lib/stats-sync/sync.ts`: `extractStepLogs` (`:968`), `parseApiCompareFromLogs` (`:1014`) and
`MISSING_STATS_PREDICATE` (`:1244`), which decides which commits are parsed again.

## Acceptance criteria

- [ ] `extractStepLogs` and `parseApiCompareFromLogs` each live in a module under `lib/stats-sync/` that imports nothing from the app, and `sync.ts` imports them.
- [ ] It is a move. No regex, return value or printed line changes, and the tests in `test/lib/stats-sync-*.test.ts` pass with only their import paths changed.
- [ ] Parsing the stored log of the newest ten commits gives the same rows before and after, read from the live database opened read-only.
