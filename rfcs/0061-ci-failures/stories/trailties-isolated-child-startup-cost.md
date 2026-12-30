---
title: "trailties-isolated-child-startup-cost"
status: closed
updated: 2026-12-30
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Duplicate of trailties-lane-bounded-by-longest-test-files, which now carries these measurements and stays open for the same work."
---

## Context

`trailties-lane-bounded-by-longest-test-files` asked for a third off `packages/trailties/test/application/configuration.test.ts` by making the shared per-test cost cheaper. trails#12044 got its time from running the first describe concurrently, as Rails' `Isolation` does (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/testing/isolation.rb:11-15`). The cost of one child did not change.

Each isolated test starts a Node process (`packages/trailties/test/support/isolation/child/runner.mjs`, with `hooks.mjs`) where MRI forks one that already holds the framework (`isolation.rb`, `Forking#run_in_isolation`). Measured locally on 2026-12-29 under `ISOLATION_DIST=1`, with a warm compile cache:

- a test that only builds an `Application`: 1.75s wall, 2.6s CPU, 2,327 modules;
- a test that boots a generated app: 2.2s wall, 3.5s CPU, 2,514 modules, 25 of them TypeScript;
- of the wall time, about 0.45s is setup files (746 modules) and about 0.8s is the test file and the framework;
- in a CPU profile, Node's own module loader is the largest group, about a fifth of the samples, then `ruby-compat`.

Every isolated trailties file pays this, so a cheaper child shortens the whole lane.

## Acceptance criteria

- The CPU time of one isolated child falls by at least a third, measured on both kinds of test above, with one process per test as before.
- The PR records the slowest numbered `Trailties Tests` leg before and after.
- Test names and file layout do not change, and `packages/trailties/test/isolation/` still passes.
