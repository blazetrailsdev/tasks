---
title: "controller-runtime-never-negative-timing-flake"
status: in-progress
updated: 2027-01-02
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12209
claim: "2027-01-02T10:11:51Z"
assignee: "build-views-strict-locals-render-test-nears-its-timeout"
blocked-by: null
closed-reason: null
---

## Context

`packages/activerecord/test/cases/trailties/controller-runtime.trails.test.ts:244-257`
("cleanupViewRuntime over overlapping queries > is never negative", added in
trails#12126) failed in "Active Record SQLite :memory: Tests (3)" on
trails#12174, a version-only release PR:
<https://github.com/blazetrailsdev/trails/actions/runs/53179877854/job/164700054200>

    AssertionError: expected 3.440135000000055 to be +0 // Object.is equality

The published queries cover `start` to the last query's `now()`. The measured
runtime is `Benchmark.realtime` around the `Promise.all`, which ends after that
`now()`. The only margin is the `spin(1)` before the measurement, so a stall of
more than about 1ms between the last `now()` and the end of `realtime` leaves
a positive remainder, and
`Math.max(elapsed - queriesRt, 0.0)` in
`packages/activerecord/lib/trailties/controller-runtime.ts` correctly returns it.
The test is at fault, not the implementation.

## Acceptance criteria

- The test no longer depends on how long the runner takes between the last query
  and the end of the measurement: the elapsed value it returns is less than the
  merged query interval by construction.
- It still fails if the `Math.max(..., 0.0)` clamp is removed, and still covers
  overlapping queries published from an async block.
- The test name is unchanged.
