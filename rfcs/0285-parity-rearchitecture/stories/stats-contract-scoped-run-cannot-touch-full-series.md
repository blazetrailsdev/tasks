---
title: "Contract tests: a scoped or partial run cannot write into the full-run stats series"
status: done
updated: 2026-12-10
rfc: "0285-parity-rearchitecture"
cluster: contract
packages: [parity]
deps:
  - parity-stats-contract-fixtures-and-summary-shape
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11333
claim: "2026-12-10T16:47:54Z"
assignee: "parity-equivalence-harness-diffs-old-and-new"
blocked-by: null
closed-reason: null
---

## Context

The coverage audit in the RFC (§ "Coverage: which packages a number covers is not recorded") found
that nothing lets a scoped run overwrite a full-run row today, but only by accident of a job name:
`syncJobLogs` and `syncCompareStats` both select `wj.name = 'Rails API/Test Comparison'`
(`packages/parity/lib/sync-stats/sync.ts:2154`, `:2303`) and the scoped job is named
`Rails API/Test Comparison (scoped)` (`.github/workflows/ci.yml:2950`). Nothing tests that, and
`classifyCompareStep` would happily classify a scoped log: `scoped-comparison.sh:63` runs
`api-compare/compare.ts --package <pkg>` and `:83` runs `test-compare/compare.ts`.

## Acceptance criteria

- [ ] The job-selection predicate is extracted to a named, exported function or constant used by both queries, with a test that `Rails API/Test Comparison (scoped)` and `Parity equivalence (advisory)` are rejected and `Rails API/Test Comparison` is accepted.
- [ ] A scoped job log fixture (one real `Rails API/Test Comparison (scoped)` run) is committed. A test seeds an in-memory database with full-run rows for a commit, runs the compare-stats sync over the scoped log for the same commit, and asserts every pre-existing row is byte-identical and no row was added.
- [ ] A test asserts that a log whose classified step carries `--package` produces no `"all"` row in `api_calls_stats` or `api_call_args_stats`.
- [ ] The compare-stats sync is callable against an injected connection for these tests; the production path still uses `stats.db`.

## Definition of done

A test that only asserts on `classifyCompareStep` does not close this story; the assertion is on rows.

## Verification

```bash
pnpm vitest run packages/parity/test/sync-stats
```
