---
title: "JobsLifecycleTest times out on a failing job and takes the file down (SQLite shard 2)"
status: in-progress
updated: 2026-12-29
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12044
claim: "2026-12-29T23:15:45Z"
assignee: "ar-shard-queue-goes-static-when-rate-limit-reset-is-far"
blocked-by: null
closed-reason: null
---

## Context

`packages/solid-queue/test/integration/jobs-lifecycle.test.ts:93` ("enqueue and run jobs that fail without retries") times out at 15s on `Active Record SQLite Tests (2)`, and nine more tests in the file then fail. Two runs on 2026-12-28, four minutes apart, show the same sequence:

- trails#11989, commit 6c6f3c2b1e: <https://github.com/blazetrailsdev/trails/actions/runs/52368673751/job/161979219741>
- trails#11990: <https://github.com/blazetrailsdev/trails/actions/runs/52369385442/job/161981721502>

Neither PR changes solid-queue. The file passed 10 of 10 locally on the first PR's branch, and the shard passed on its next push.

The logs then hold:

- `HookTimeoutError` from the `afterEach` at `jobs-lifecycle.test.ts:67`, which awaits `worker.stop()` and `dispatcher.stop()`.
- `Executor could not complete all tasks in 2 seconds` from `waitForExecutor` (`packages/solid-queue/test/test-helper.ts:41`).
- `InstrumentationAlreadyStartedError: Called start on an already started transaction` (`packages/activerecord/lib/connection-adapters/abstract/transaction.ts:156`), under `ConnectionPool.pinConnectionBang`.

This is not the leaked connection of `solid-queue-jobs-lifecycle-leaks-a-connection` (done), which failed "enqueue and run jobs". The cause is not known: the first question is what blocks the test past its own `waitWhileWithTimeout(3, …)`.

Upstream: `vendor/solid_queue/v1.7.2/test/integration/jobs_lifecycle_test.rb:36-50`, where the teardown stops the worker and dispatcher with no executor wait (`vendor/solid_queue/v1.7.2/test/test_helper.rb:71-82`). `solid-queue-test-teardown-drops-the-executor-wait` and `solid-queue-worker-and-jobs-lifecycle-tests-opt-out-of-transactional-tests` touch the same teardown and may bear on it.

## Acceptance criteria

- The cause of the first timeout is found and named, with a run that reproduces it.
- The fix is in the code that blocks, and the test body stays as upstream's, with no longer timeout and no retry.
- One timed-out test no longer fails the rest of the file through the shared connection.
