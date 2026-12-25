---
title: "stats sync: the predicate that picks which commits are parsed again has a test"
status: draft
updated: 2026-12-25
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`MISSING_STATS_PREDICATE` (trailmap `lib/stats-sync/missing-stats-predicate.ts:1`) is the SQL that decides which stored job logs `syncCompareStats` (`lib/stats-sync/sync.ts:1136`, used at `:1140`) parses again. No test under `test/` covers it. trailmap#292 moved it out of `sync.ts` unchanged.

A wrong clause is silent both ways: a commit with a missing series is never parsed again, or every historic log is parsed again on each refresh. The predicate's own SQL comments describe that second case for logs from before the `--privates` and `--calls` steps.

The module has no imports, so a test needs only a stats-sync schema and a few rows, not GitHub.

## Acceptance criteria

- [ ] A test selects from `raw_job_logs rjl` with the predicate and shows that a commit with every expected row and step log is not selected.
- [ ] It shows that a commit is selected when any one of these is missing: test rows, API rows, private API rows, call rows, or a required `compare_logs` step.
- [ ] It shows that a log with no `--privates` or `--calls` step is not selected for lacking those rows, and that one with the older `--wide-calls` flag is.
