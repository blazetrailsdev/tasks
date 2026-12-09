---
title: "The stats sync reads `parity-stats.v1.json` first, records coverage, and keeps the log parsers as the historic fallback"
status: ready
updated: 2026-12-09
rfc: "0285-parity-rearchitecture"
cluster: stats
packages: [parity]
deps:
  - parity-stats-v1-artifact-with-coverage
  - stats-contract-scoped-run-cannot-touch-full-series
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`syncCompareStats` (`packages/parity/lib/sync-stats/sync.ts:2291-2497`) parses job logs into
`test_compare_stats`, `api_compare_stats`, `api_compare_privates_stats`, `api_calls_stats`,
`api_call_args_stats` and `bump_ledger_stats`, each unique on `(merge_commit_sha, package)` or
similar (`:2378`, `:2400`, `:2419`, `:2464`). No row records what the run covered: the two call tables hold one
`"all"` row per commit (`:2423-2456`), a commit whose full job was skipped has no row, and
`MISSING_STATS_PREDICATE` (`:2237-2283`) infers which steps ran from `LIKE` matches on the log.

## Acceptance criteria

- [ ] For a commit with a `parity-outputs-<sha>` artifact containing `parity-stats.v1.json`, the sync writes its rows from the artifact. For every other commit, which is all of history, it uses the existing log parsers, unchanged.
- [ ] Each stats table gains `scope` and `coverage_hash` columns by migration; existing rows are backfilled `scope = 'full'`, `coverage_hash = NULL`. A `run_coverage` table holds one row per commit and scope: the packages, the excluded packages with reasons, and each gate's package list and enrollment hash.
- [ ] A repo-wide row (`package = 'all'`) or any total is written only from a `scope: "full"` artifact. A `scoped` or `changed` artifact writes per-package rows keyed so they cannot collide with a full row for the same commit (the unique index includes `scope`), and writes no row for a package outside its coverage.
- [ ] A commit whose full job did not run gets a `run_coverage` row with `scope = 'not-run'` and the reason, so a gap is data.
- [ ] The summary the sync prints, and any trend it computes, compares only rows with equal `coverage_hash`, and reports a hash change as a coverage change.
- [ ] The contract suite passes unchanged, and `stats-contract-scoped-run-cannot-touch-full-series` gains the artifact case: a scoped artifact fed through the sync changes zero full-series rows.
- [ ] The sync logs, per run, how many commits were read from the artifact and how many fell back to logs; `cron-wrapper.sh`'s gap report is unaffected.
- [ ] The PR body lists every downstream reader of the changed tables that was checked (trailmap's queries among them) and states that added columns break none.

## Definition of done

Deleting or editing a log parser does not close this story; the parsers stay for historic logs.

## Notes

`stats.db` is shared and live. Write the migration to be idempotent, as the existing ones in `sync.ts:590-1140` are, and test it on a copy.
