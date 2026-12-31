---
title: "Writebook's system teardown defines its test method; the guide says PARALLEL_WORKERS overrides fileParallelism"
status: in-progress
updated: 2026-12-31
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: trails#12089
claim: "2026-12-31T01:00:56Z"
assignee: "writebook-system-teardown-names-its-test-method"
blocked-by: null
closed-reason: null
---

## Context

Two leftovers from trails#12089.

1. `examples/electron-writebook/test/application-system-test-case.ts:17-21`:
   `teardown()` copies Vitest's assertion count and runs `afterTeardown()`. If a
   test fails before its first `expect` (in `signIn`, say), `assertions` is 0, so
   `packages/activesupport/lib/testing/tests-without-assertions.ts` calls
   `rbObjMethod(this, this.name)` on a name the instance has no method for. That
   would add a NameError to the failing test. Found by reading, not reproduced.
   In Rails the instance always has the method
   (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/testing/tests_without_assertions.rb`).
   `packages/actionpack/test/support/teardown-system-test.ts` defines the method on
   the instance first; `examples/chat` has a `test()` method.
2. `packages/website/docs/guides/testing.md:382-384` says `fileParallelism: false`
   runs the files one at a time "whatever their number". `PARALLEL_WORKERS` still
   overrides it (`packages/trailties/lib/test-unit/parallelize.ts:33`), and the guide
   no longer says so.

## Acceptance criteria

- A writebook system test that fails before its first `expect` reports only its own failure.
- The testing guide says that `PARALLEL_WORKERS` overrides `fileParallelism: false`.
