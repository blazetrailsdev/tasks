---
title: "a-shard-sibling-leaves-base-configurations-empty"
status: in-progress
updated: 2026-12-13
rfc: "0189-activerecord-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11392
claim: "2026-12-13T04:25:49Z"
assignee: "a-shard-sibling-leaves-base-configurations-empty"
blocked-by: null
closed-reason: null
---

## Context

In trails#11372's first CI run, "Active Record SQLite Tests (3)"
(run 48920174558, job 150457336822) failed `packages/activerecord/test/cases/test-fixtures.test.ts`
"doesnt rely on active support test case specific methods" at `:84` with
`AdapterNotSpecified: The arunit database is not configured for the test environment`,
and an empty list of available configurations. The same file passed on the
isolated re-run in that job, and on `main`.

`scripts/ci/ar-non-isolated-cases.sh` runs the cases with `isolate: false`, so
an earlier file in the shard left `Base.configurations` empty. Which one is not
known. `test-databases.trails.test.ts` is ruled out: it restores the value, and
the two files pass together in one fork. Rails' counterparts restore it in an
`ensure` (`vendor/rails/v8.1.4.1/activerecord/test/cases/test_databases_test.rb:51-54`).

The re-run hides the leak, at the cost of a warning and a second vitest start.

## Acceptance criteria

- [ ] The file that leaves `Base.configurations` empty is named, by replaying the shard's file order from the job log.
- [ ] It restores the configurations as its Rails counterpart does.
- [ ] `test-fixtures.test.ts` passes after that file with `AR_SPLIT=cases` in one fork, and fails there without the fix.
