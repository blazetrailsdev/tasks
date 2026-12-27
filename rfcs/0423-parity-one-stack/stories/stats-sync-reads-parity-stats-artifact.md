---
title: "trailmap: the stats sync reads `parity-stats.v1.json` first, records coverage, and keeps the log parsers as the historic fallback"
status: in-progress
updated: 2026-12-27
rfc: "0423-parity-one-stack"
cluster: stats
packages: []
deps:
  - parity-stats-v1-artifact-with-coverage
  - stats-contract-scoped-run-cannot-touch-full-series
deps-rfc: []
est-loc: 650
priority: null
pr: trailmap#299
claim: "2026-12-26T23:38:54Z"
assignee: "scoped-comparison-job-duration-after-the-command"
blocked-by: null
closed-reason: null
---

**Repo: trailmap.** The PR lands there (`tasks done … --pr trailmap#N`).

## Context

The nightly sync is trailmap's `StatsSyncJob` (`config/recurring.yml:14`,
`app/jobs/stats-sync-job.ts`), which runs `lib/stats-sync/sync.ts` against
`STATS_SYNC_DB`. trails' own copy, `packages/parity/lib/sync-stats/`, no longer
runs from cron; a change there does not reach trailmap's numbers. Line numbers
below are trailmap at `86aaefb9`.

- `syncCompareStats` (`lib/stats-sync/sync.ts:1291-1487`) parses job logs into
  `test_compare_stats`, `api_compare_stats`, `api_compare_privates_stats`,
  `api_calls_stats` and `api_call_args_stats`, each unique on
  `(merge_commit_sha, package)`. The two call tables hold one `"all"` row per
  commit. `MISSING_STATS_PREDICATE` (`:1244`) infers which steps ran from `LIKE`
  matches on the log.
- `syncPackageSummaries` (`:1538-1625`) already downloads
  `parity-outputs-<sha>` per commit and reads `package-summary.json` from it,
  trying each of `PACKAGE_SUMMARY_PATHS` (`:1528`). A commit with no artifact is
  recorded in `sync_log.missing_artifact` and never retried.
- No row records what the run covered, and a commit whose full job was skipped
  has no row.
- The schema is `db/stats-sync-migrate` (dumped to `db/statsSync_schema.ts`).
- Readers of the five tables: `app/models/compare-run.ts` and its subclasses,
  `app/models/parity-metric.ts`, `app/controllers/packages-controller.ts`
  (`latestRatios`, `firstMerged`, the charts) and
  `lib/stats-sync/missing-compare-data.ts`. None knows about a scope.

The shape of the file is `packages/parity/lib/parity-stats.v1.schema.json` in trails: read and validate
against that schema. The rules for coverage, and an example of the file, are in the `parity-one-stack`
RFC, § "What `parity-stats.v1.json` holds".

## Acceptance criteria

- [ ] For a commit whose `parity-outputs-<sha>` artifact holds `parity-stats.v1.json`, the sync writes that commit's rows in the five tables from the artifact. For a commit older than the first one that uploads the file, which is all of history, it uses the existing log parsers, unchanged.
- [ ] One download per commit serves both the package summary and the stats. A commit already in `package_meta` or `sync_log.missing_artifact` is not downloaded again for stats if it is older than the first commit that uploads the file, and is read from its log.
- [ ] A newer commit whose full job succeeded and whose artifact or file is missing is reported by commit and retried on the next run. It is never read from its log without a word.
- [ ] A commit read from the file is not selected again. `MISSING_STATS_PREDICATE` expects `compare_logs` rows for the `api_compare` and `test_compare` steps of every commit, so it would pick such a commit on every run once the CI job no longer has those steps. Tested with a log that has no compare step.
- [ ] An unknown `version`, or a file that does not match the v1 shape, is an error the sync reports by commit, never a silent fall back to the log.
- [ ] A `db/stats-sync-migrate` migration adds `scope` and `coverage_hash` to the five tables, backfills existing rows as `scope = 'full'`, `coverage_hash = NULL`, and widens each unique index to include `scope`. A `run_coverage` table holds one row per commit and scope: the packages, the excluded packages with reasons, and each gate's package list and enrollment hash.
- [ ] A `package = 'all'` row or any total is written only from a `scope: "full"` artifact. A `scoped` or `changed` artifact writes per-package rows under its own scope, and no row for a package outside its coverage.
- [ ] Every reader listed above reads `scope = 'full'` rows only, so a scoped row changes no page, chart or missing-data check (tested with a full and a scoped row for the same commit). If the added columns or wider index break a reader, the columns move to a side table keyed by row id.
- [ ] A commit whose full job did not run gets a `run_coverage` row with `scope = 'not-run'` and the reason, so a gap is data.
- [ ] A comparison between runs that the sync prints uses only rows with equal `coverage_hash`, and reports a hash change as a coverage change.
- [ ] The sync logs, per run, how many commits were read from the artifact and how many fell back to logs. The log lines btwhooks' stats watcher reads (the `=== <time> ===` headers and `[cron-wrapper]` lines) are unchanged.
- [ ] Existing parser tests (`test/lib/stats-sync-parse-*.test.ts`) pass unchanged.
- [ ] The PR body lists every reader of the five tables that was checked.

## Definition of done

Deleting or editing a log parser does not close this story; the parsers stay for historic logs. Neither does a change to trails' `packages/parity/lib/sync-stats/`.

## Notes

`STATS_SYNC_DB` is live: test the migration on a copy. Trailmap stores no
bump-ledger rows (trails' `bump_ledger_stats` has no counterpart there), so the
artifact's ledger rows are ignored here. Storing them is separate work.

Showing the recorded coverage on a page ("not enrolled", "not run") is out of
scope: `package-summary-schema-pin-and-coverage-states` files a trailmap story for it.
