---
title: "sync-stats: zero-parse guard for api_compare and isolated-step parse for test_compare"
status: in-progress
updated: 2026-12-26
rfc: "0423-parity-one-stack"
cluster: null
packages: [scripts]
deps:
  - stats-feed-pinned-to-the-parsers-trailmap-runs
deps-rfc: []
est-loc: 250
priority: null
pr: trailmap#295
claim: "2026-12-26T13:14:38Z"
assignee: "parity-stats-api-misplaced-new-format"
blocked-by: null
closed-reason: null
---

## Context

Combines two RFC 0025 drafts (swept 2026-08-17). Both are parsing hygiene in
the same function, `syncCompareStats` (`scripts/sync-stats/sync.ts`).

### `parseApiCompareFromLogs` has no zero-parse guard

PR #5721 added a zero-parse drift warning for `test_compare`: when a job log
contains that step but `parseTestCompareFromLogs` returns zero packages, the
sync warns per-log and in the run summary. The guard exists because a
summary-line format change (#3825's nested `N extra (TS only)` parenthetical)
silently emptied the `test_compare_stats` feed for **six weeks** with no error.

`parseApiCompareFromLogs` has the identical failure mode and no such guard. It
carries two regexes (`reNew` for the method-centric format, `reOld` for the
historical classes/modules format), so it has already survived one format
migration — the next one fails silently exactly as `test_compare` did. The
`api_compare_privates` feed is in the same position.

### test stats are parsed from the whole job log, not the isolated step

In the same function, api stats are parsed from the _isolated_ step log with an
explicit rationale ("Parse the public-API step in isolation so the privates
step (same log format, appended below it) doesn't overwrite entries") — but test
stats use `parseTestCompareFromLogs(logs)`, not
`parseTestCompareFromLogs(stepLogs.get("test_compare"))`.

`parseTestCompareFromLogs` populates a Map keyed by package name, so the last
matching summary line in the whole log wins. Any second step emitting the same
`pkg — N/M tests (P%) | … files | … misplaced` shape silently overwrites the
real numbers — the api side already had to be fixed for exactly this.

Both feeds are trails-internal tooling — no Rails counterpart, so this is not a
convergence story.

## Acceptance criteria

**Repo: trailmap.** The sync that runs is trailmap's `lib/stats-sync/sync.ts` (`syncCompareStats`), so the PR
lands there (`tasks done … --pr trailmap#N`). Its `test_compare` guard is already there
(`zeroParseTestCompare`, `:1328-1480`).

- [ ] The sync warns per log and in the run summary when an `api_compare` or `api_compare_privates` step is present but parses to zero packages, as the `test_compare` guard does.
- [ ] It warns the same way when a stored log of a successful `Rails API/Test Comparison` job holds no step the classifier recognises. That is what a job with one `parity comparison` step looks like, and today it is silent. A commit read from `parity-stats.v1.json` does not warn.
- [ ] Test numbers come from the `test_compare` step when the log has one, and from the whole log only when it does not, as the public API numbers are read today.
- [ ] The `convention-compare.ts` branch of the step classifier stays, because a historic log may need it.
- [ ] Parsing a sample of stored logs from each year gives the same rows before and after, or the PR body explains each difference.
- [ ] Tests cover a changed api summary line (zero rows, a warning), a log with no recognised step (a warning), and a log with a second step in the test-compare shape (the real numbers win).
