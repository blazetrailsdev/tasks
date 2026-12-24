---
title: "Benchmark.realtime tests time a busy loop and flake on a loaded runner"
status: done
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#11789
claim: "2026-12-24T02:42:07Z"
assignee: "ar-i18n-test-leaks-replaced-backend"
blocked-by: null
closed-reason: null
---

## Context

`packages/activesupport/test/benchmark.test.ts:12-20` ports `vendor/rails/v8.1.4.1/activesupport/test/benchmark_test.rb` `test_realtime` and `test_realtime_millisecond`. Rails times `sleep 0.01`. The port times a local `sleep` (`benchmark.test.ts:6-9`), a loop that spins on `performance.now()`, and checks the result against the same 0.01..0.02 window.

On a busy runner the spin can be descheduled past the 10 ms of slack. It failed `Unit Tests (2)` on trails#11710 (run 51123376535, job 157875478626) with "Expected 0.01..0.02 to include 0.0212"; that PR does not touch activesupport. Spinning also uses a core for the whole wait, which adds to the load that makes it fail. Whether Rails' own test flakes the same way was not checked.

`rbFSleep` (`packages/ruby-compat/lib/thread.ts:637`) is the port of `Kernel#sleep`, and it returns a promise.

## Acceptance criteria

- The two tests time the ported `Kernel#sleep`, not a busy loop, if `Benchmark.realtime` can await its block as Rails' call shape needs; otherwise the reason is recorded in this story.
- The test names and the asserted 0.01..0.02 and 10..20 windows still match `benchmark_test.rb`.
- Both tests pass 50 runs in a row while every core is busy, and the approach that achieves it does not skip or retry them.
