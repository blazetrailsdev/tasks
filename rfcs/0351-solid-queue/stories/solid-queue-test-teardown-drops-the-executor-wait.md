---
title: "solid-queue-test-teardown-drops-the-executor-wait"
status: draft
updated: 2026-12-25
rfc: "0351-solid-queue"
cluster: null
packages: []
deps:
  - solid-queue-tests-run-without-ar-leak-check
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

trails#11839 added a wait to the solid-queue base teardown that upstream does not have:

- `packages/solid-queue/test/test-helper.ts:35-57`: `waitForExecutor(globalIoExecutor())` runs before the ported teardown body, which now sits in its `finally`. The helper is ActionCable's `wait_for_executor` (`vendor/rails/v8.1.4.1/actioncable/test/test_helper.rb:30-38`), not Solid Queue's.
- `packages/solid-queue/test/dispatcher.trails.test.ts:23`: `DispatcherTeardownTest` covers that wait and has no upstream test.

Upstream's teardown restores `on_thread_error`, clears `JobBuffer`, deletes the pidfile and calls `destroy_records` when the class is non-transactional, with no wait (`vendor/solid_queue/v1.7.2/test/test_helper.rb:71-82`).

The wait exists because solid-queue tests run under AR's internal `checkConnectionLeaks` (registered at `packages/activerecord/test/cases/helper.ts:48`). `Dispatcher#stop` only cancels the maintenance timer (`vendor/solid_queue/v1.7.2/lib/solid_queue/dispatcher/maintenance.rb:45-47`), so a `run_now` run still in flight holds a connection and the check reports a leak. `solid-queue-tests-run-without-ar-leak-check` removes that check from these tests. After it, the wait has no reason to exist. Until then, removing the wait brings back the intermittent red on main.

## Acceptance criteria

- After `solid-queue-tests-run-without-ar-leak-check` has landed, the `teardown` in `packages/solid-queue/test/test-helper.ts` matches `test_helper.rb:71-82`: no `waitForExecutor`, no `try` / `finally`, and no imports left over from them.
- `DispatcherTeardownTest` is removed from `dispatcher.trails.test.ts`.
- `dispatcher.test.ts`, `dispatcher.trails.test.ts`, `worker.test.ts` and `integration/jobs-lifecycle.test.ts` pass on SQLite, PostgreSQL and MariaDB.
