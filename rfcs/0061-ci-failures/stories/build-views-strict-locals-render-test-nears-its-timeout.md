---
title: "build-views strict-locals render test exceeds its 30 s timeout under load"
status: in-progress
updated: 2027-01-02
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#12209
claim: "2027-01-02T10:11:51Z"
assignee: "build-views-strict-locals-render-test-nears-its-timeout"
blocked-by: null
closed-reason: null
---

## Context

"checks a template's render({ partial, locals }) against the partial's strict locals" (`packages/trails-tsc/test/build-views.test.ts:1563`) compiles the framework's sources with TypeScript 5: its `paths` maps `@blazetrails/*` to `packages/*/lib/index.ts`. It runs on the 30 s timeout of its vitest project (`vitest.config.ts`).

Measured locally while verifying trails#12074, on a shared machine:

- It hit the 30 s timeout in four runs, at load averages of about 30 to 45. One of those took 61 s with the test run alone at load 40.
- With `--testTimeout=300000` it passed in 36 s at load 37, so its assertions hold.
- It passed within 30 s in an earlier run of the same shard. It was not timed on an idle machine or on main.

`trails-tsc-build-views-tests-share-one-timeout` (trails#10213) covered the tests on the old 5 s default, not this one.

TS-only tooling; no Rails counterpart.

## Acceptance criteria

- The test's time is measured on CI and on an idle machine, and the part that takes it is named.
- The test no longer compiles framework sources it does not need, or has a timeout with room above the measured time.
- It still fails for an unknown or a missing local. No test name changes.
