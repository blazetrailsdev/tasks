---
title: "Check whether three Trailties CI lanes got slower with vitest 5"
status: blocked
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps:
  - mountable-engine-loads-twice-when-the-framework-is-external
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11800
claim: "2026-12-24T13:44:36Z"
assignee: "playground-firefox-smoke-misses-visible-preview-heading"
blocked-by: "Waits for mountable-engine-loads-twice-when-the-framework-is-external: the last slow file, scaffold-generator.test.ts (277s to 316s), generates mountable engines, which break when the framework is external. trails#11800 names the causes and fixes the other files."
closed-reason: null
---

## Context

After the move to vitest 5 (trails#11760), some Trailties lanes looked slower in CI. Seconds in the test step, that PR's runs against runs of other branches on 2026-12-22 and 2026-12-23:

- `Trailties Tests (test, packages/trailties/test/application/test.test.ts)`: 117, 174, 176 against 101-156 (median 119).
- `Trailties Tests (2)`: 474, 575 against 336-470 (median 414).
- `Trailties Tests (3)`: 543, 735 against 419-675 (median 504).

The other Trailties shards moved both ways, and `test-runner.test.ts` took 298, 307 and 472 against 282-460. The sample is small and the shard contents may have moved, so this is a suspicion, not a measured regression. A 12-test slice of `test-runner.test.ts` on a 24-core machine showed no slowdown (99s and 104s on vitest 3, 94s and 79s on vitest 5).

These tests start `trails test` in a child process, which boots vitest again. `packages/trailties/lib/test-unit/parallelize.ts` decides the nested run's worker count, and trails#11760 changed it to use all processors unless `maxWorkers` is set, so oversubscription on a 4-core runner is the first thing to check.

## Acceptance criteria

- The test-step times of these three lanes are compared over at least ten runs of `main` before and after trails#11760.
- If they are slower, the cause is named and fixed without changing the worker count Rails gives (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/test_case.rb:113-126`).
- If they are not, the story is closed with the numbers.
