---
title: "sync-stats: the api-compare log regex drops every hyphenated package"
status: done
updated: 2026-12-09
rfc: "0285-parity-rearchitecture"
cluster: contract
packages: [parity]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11288
claim: "2026-12-09T13:14:39Z"
assignee: "sync-stats-api-compare-regex-drops-hyphenated-packages"
blocked-by: null
closed-reason: null
---

## Context

`parseApiCompareFromLogs` (`packages/parity/lib/sync-stats/sync.ts:2029-2087`) captures the package
name as `(\w+)` in all three of its regexes (`reNew` at `:2042`, `reOld` at `:2044-2045`, `reEarliest`
at `:2073`). `\w` does not match `-`, so a summary line such as

```text
  rack-session  —  10/12 methods (83.3%)  |  files: 3/4
```

(printed by `packages/parity/lib/api-compare/compare.ts:7740`) matches nothing. The test-compare
parser already uses `[\w-]+` (`packages/parity/lib/sync-stats/parse-test-compare.ts:18`).

Measured on `~/github/blazetrailsdev/stats.db` on 2026-12-08: `api_compare_stats` holds 42 packages
for its latest commit and has never held a hyphenated package; neither has
`api_compare_privates_stats`. `test_compare_stats` holds 60 for its latest commit, 20 of them
hyphenated. So every total summed from the two api tables silently leaves out `ruby-compat`,
`rack-session`, `did-you-mean` and the rest: a partial set recorded as the run's set.

This is an existing defect, found while auditing coverage for this RFC. It has no dependencies and
should land before the contract fixtures, which then pin the corrected values. Related, not
duplicated: `sync-stats-compare-parse-hygiene` (RFC 0025, draft) covers the zero-parse guard and the
whole-log parse.

## Acceptance criteria

- [ ] `parseApiCompareFromLogs` is moved to its own module beside `parse-test-compare.ts` and exported, so it is testable without importing `sync.ts` (which opens the DB at import, `sync.ts:150`).
- [ ] All three regexes accept `[\w-]+` for the package name; `Overall` is still skipped.
- [ ] A test feeds a log with `arel`, `rack-session` and `ruby-compat` lines in each of the three formats and gets all three packages back.
- [ ] The same function is used for the `api_compare_privates` step, so both tables gain the hyphenated packages.
- [ ] `pnpm stats:sync --reparse-logs` is run once after merge and the PR body records the before and after package counts for the latest commit in both api tables.

## Definition of done

Widening the regex without a test that fails on the old regex does not close this story.

## Verification

```bash
pnpm vitest run packages/parity/test/sync-stats
sqlite3 -readonly ~/github/blazetrailsdev/stats.db \
  "select count(*) from api_compare_stats where package like '%-%'"
```
