---
title: "solid-queue-tests-skip-query-cache-and-raising-wait"
status: draft
updated: 2026-12-14
rfc: "0123-blocked-convergence-holding"
cluster: null
packages:
  - "solid-queue"
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#11425 ported `skipActiveRecordQueryCache` into `packages/solid-queue/test/support/processes-test-helper.ts` and wrapped the shared helpers Rails wraps. Two gaps remain against solid_queue v1.7.2.

1. Test bodies still call `Record.uncached` where Rails calls `skip_active_record_query_cache` (`vendor/solid_queue/v1.7.2/test/test_helper.rb:117-124`). The Rails helper also wraps `JobResult.uncached`, so in trails `JobResult` reads stay cacheable. Examples:
   - `test/integration/fiber-processes-lifecycle.test.ts:136` against `test/integration/fiber_processes_lifecycle_test.rb:30`
   - `test/integration/lifecycle-hooks.test.ts:129` against `test/integration/lifecycle_hooks_test.rb:112`
   - the same spelling is in `fork-supervisor.test.ts` and, under `test/integration/`, in the `async-processes-lifecycle`, `forked-processes-lifecycle`, `recurring-tasks`, `concurrency-controls` and `supervisor-boot-signal` tests (`grep -rn "Record.uncached(" packages/solid-queue/test`).
2. `wait_while_with_timeout!` (`test_helper.rb:101-109`) has no port. It runs the loop under `Timeout.timeout` and raises `Timeout::Error`; `wait_while_with_timeout` (`:96-99`) calls it and rescues that error. The trails `waitWhileWithTimeout` is a deadline loop that never raises, so tests that use the bang form in Rails pass silently past a timeout. Rails call sites: `integration/instrumentation_test.rb:13,29,46,63,100`, `models/solid_queue/recurring_task_test.rb:85`, `integration/supervisor_boot_signal_test.rb:44`, `integration/forked_processes_lifecycle_test.rb:149,259`.

## Acceptance criteria

- Each `Record.uncached` in a solid-queue test whose Rails body calls `skip_active_record_query_cache` calls `skipActiveRecordQueryCache`.
- `wait_while_with_timeout!` is ported under the name `docs/ruby-ts-conventions.md` gives it, raising `Timeout.Error`; `waitWhileWithTimeout` calls it and rescues, as Rails does.
- Each Rails `wait_while_with_timeout!` call site listed above uses the raising form in its trails test.
- The solid-queue suite passes.
