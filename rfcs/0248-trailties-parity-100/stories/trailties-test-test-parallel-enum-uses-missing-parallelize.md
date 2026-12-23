---
title: "trailties-test-test-parallel-enum-uses-missing-parallelize"
status: in-progress
updated: 2026-12-23
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11740
claim: "2026-12-23T02:24:31Z"
assignee: "isolated-engine-route-helpers-scoped-to-namespace"
blocked-by: null
closed-reason: null
---

## Context

`packages/trailties/test/application/test.test.ts:540` writes a generated test file that calls
`ActiveSupport.TestCase.parallelize({ threshold: 1, workers: 2 })`. trails has no
`TestCase.parallelize`: `parity/conventions.ts` skips it because vitest owns worker scheduling, so
the call is a `TypeError`. The case only runs with `ARCONN=postgresql`, and the
`trailties-postgres-tests` job in `.github/workflows/ci.yml` does not list this file, so CI never
runs it.

`trails test` now runs in parallel from the app's Vitest config (`fileParallelism`, `maxWorkers`,
`pool`), with `config.activeSupport.testParallelizationThreshold` as the threshold and one database
per forked worker. See `packages/trailties/lib/test-unit/parallelize-executor.ts`,
`packages/trailties/lib/test-help.ts`, and `exerciseParallelizationRegardlessOfMachineCoreCount` in
`packages/trailties/test/application/test-runner.test.ts`.

Vitest parallelises by file, so the generated test needs two files to occupy both workers.

Rails: `vendor/rails/v8.1.4.1/railties/test/application/test_test.rb`, the test whose generated
`UserTest` asserts "favorite_color uses database type (worker N)".

## Acceptance criteria

- [ ] The generated app in that test runs in parallel through its Vitest config, not through
      `TestCase.parallelize`.
- [ ] The test passes with `ARCONN=postgresql`.
