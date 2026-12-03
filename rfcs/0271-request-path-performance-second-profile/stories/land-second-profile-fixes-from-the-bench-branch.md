---
title: "Land the second-profile fixes from the bench branch"
status: in-progress
updated: 2026-12-03
rfc: "0271-request-path-performance-second-profile"
cluster: framework
packages: ["sqlite3", "ruby-compat", "activerecord", "activesupport", "activemodel"]
deps: []
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11056
claim: "2026-12-03T16:52:21Z"
assignee: "land-second-profile-fixes-from-the-bench-branch"
blocked-by: null
closed-reason: null
---

## Context

The fixes for this RFC's hotspots are written and measured, and sit unmerged on
the trails branch `lets-run-the-12-dollar-server-performanc-231b` (pushed to
origin, seven commits on top of main `f8fb864232`). This story lands them.

| Commit       | What it does                                                                                                                                                                               | Story it implements                                                                       | Measured (same boot, 4,000 users)                            |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `5ba93708a8` | `packages/sqlite3/lib/engine/better-sqlite3.ts`, `libsql.ts`, `statement-tail.ts`: column metadata read once per execution, bind layout memoized, tail scan skipped for a single statement | `sqlite3-statement-metadata-reads-columns-once`, `sqlite3-prepare-and-bind-scan-sql-once` | about -47 us/req, -18 KB/req                                 |
| `7dca0067a1` | `packages/ruby-compat/lib/include.ts` `plainIvars` + `_plainIvarsClone`; `packages/activerecord/lib/relation.ts` opts in                                                                   | `plain-data-clone-without-per-key-descriptors`                                            | about -21 us/req, -28 KB/req                                 |
| `81dd1713fa` | `packages/activerecord/lib/type/serialized.ts` `loadSerializedAttributes` answers synchronously for a class with no async coder; callers in `relation.ts`, `querying.ts`                   | `serialized-attribute-load-skips-models-without-async-coders`                             | -8 us/req sampled, -15 KB/req                                |
| `ce313e92aa` | `packages/ruby-compat/lib/kernel-catch.ts` `kernelCatchSettling`; `packages/activesupport/lib/callbacks.ts` `defaultTerminator` uses it                                                    | `callbacks-terminator-catch-without-context-copy`                                         | -8 us/req sampled, -7 KB/req                                 |
| `804d3060dc` | `packages/ruby-compat/lib/variable.ts` `constGet` remembers a validated path; `packages/activemodel/lib/type/helpers/numeric.ts` number fast path                                          | `triage-half-percent-request-path-costs`                                                  | constGet -5 us/req sampled; the numeric arm measured nothing |
| `3bb9cbd945` | `packages/activerecord/lib/connection-adapters/pool-manager.ts` `eachPoolConfig` walks the role map natively                                                                               | `triage-half-percent-request-path-costs`                                                  | not measured                                                 |
| `acbb6824bc` | `packages/ruby-compat/test/kernel-catch.trails.test.ts`: the no-tag throw test without a cast lint-staged strips                                                                           | (test fix)                                                                                | n/a                                                          |

All five measured commits together: 1,284 -> 1,199 us of CPU per request
(-6.6%, three interleaved rounds) and 311 -> 235 KB allocated per request.

Known state of the branch:

- Only the touched test files were run locally; all passed. The full suites
  have not run.
- `pnpm parity:changed` fails locally for activerecord (extra-surface,
  body-pins, call-args). Most named rows are in files the branch does not
  touch; which are the branch's own is not yet established.
- The `Numeric#cast` arm in `804d3060dc` (`@inventedArm if`) made no measurable
  difference and should be dropped.
- `plainIvars` and `kernelCatchSettling` are new ruby-compat exports carrying
  `@noRailsEquivalent PERMANENT` and `@perf` receipts.

## Acceptance criteria

- The commits above are on main, by cherry-pick or by opening the PR from the
  branch, rebased on current main.
- The `Numeric#cast` number arm is removed before landing.
- `pnpm parity:changed` is green for every touched package, with each failure
  either fixed in the code or shown to exist on main without the branch.
- The stories named in the table are marked done against the landing PR. They
  are currently claimed by the session that wrote the branch.
- If the work exceeds the PR ceiling, it lands as one PR per row of the table,
  in table order, each from main.
