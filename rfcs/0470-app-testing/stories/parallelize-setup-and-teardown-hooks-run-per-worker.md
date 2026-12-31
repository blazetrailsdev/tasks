---
title: "parallelizeSetup and parallelizeTeardown run once per parallel worker"
status: in-progress
updated: 2026-12-31
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#12111
claim: "2026-12-31T10:59:50Z"
assignee: "assertion-messages-await-an-async-inspect"
blocked-by: null
closed-reason: null
---

## Context

Rails gives an app hooks that run once in each parallel worker: `parallelize_before_fork`,
`parallelize_setup { |i| }` and `parallelize_teardown { |i| }`
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/test_case.rb:138, 155, 172`),
which register on `ActiveSupport::Testing::Parallelization`
(`activesupport/lib/active_support/testing/parallelization.rb`). Active Record's own
per-worker databases use the same hooks
(`activerecord/lib/active_record/test_databases.rb`), and the Active Storage guide uses
`parallelize_setup` to give each worker its own disk root.

trails skips them (`parity/conventions.ts:874-894`) because `parallelize` had no port, and
`generated-test-helper-parallelize` was closed on that ground. trails#12089 made
`parallelize` (`packages/trailties/lib/test-unit/parallelize.ts`) the public call of every
generated app, so the reason no longer holds. An app now has to read the pool id itself:
`examples/devise-gallery/config/environments/test.ts` puts `env.VITEST_POOL_ID` in its
letter_opener directory, and `packages/website/docs/guides/testing.md` ("parallel" section)
shows the same for a hand-managed database. Under Vitest a setup file runs once per test
file, not once per worker, so it is not the same hook.

Converged shape: `TestCase.parallelizeSetup(block)` and `TestCase.parallelizeTeardown(block)`
register on a ported `Testing::Parallelization` hook list. `trailties/lib/test-help.ts`,
which already calls `TestDatabases.afterFork(TestCase.parallelWorkerId)`, runs the setup
hooks with the worker's number, and `TestDatabases` registers through the same list as it
does in Rails.

## Acceptance criteria

- `parallelizeSetup` and `parallelizeTeardown` exist on `TestCase` with Rails' signatures and receive the worker's number, and their entries leave `SKIP_GROUPS`; `parallelize_before_fork` is ported or its skip gives its own reason.
- `TestDatabases` registers its per-worker work through the same hooks.
- devise-gallery's letter_opener directory and the testing guide use `parallelizeSetup` in place of `VITEST_POOL_ID`.
