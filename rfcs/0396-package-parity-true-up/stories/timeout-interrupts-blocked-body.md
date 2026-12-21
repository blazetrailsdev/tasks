---
title: "timeout-interrupts-blocked-body"
status: in-progress
updated: 2026-12-21
rfc: "0396-package-parity-true-up"
cluster: null
packages: ["ruby-compat", "connection-pool"]
deps:
  - thread-kill-unwinds-awaiting-body
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11665
claim: "2026-12-21T13:10:44Z"
assignee: "ar-test-boot-sets-base-logger"
blocked-by: null
closed-reason: null
---

## Context

`Timeout.timeout` (`vendor/ruby/v3.3.11/lib/timeout.rb:169`) raises `Timeout::Error` _into_ the running block. The block's `ensure` clauses therefore run before `timeout` returns.

`packages/ruby-compat/lib/timeout.ts:16-37` instead races the block against a timer with `Promise.race`. The timer rejects while the block is still running, and the block settles later without anyone observing it.

connection_pool's `test_with_timeout` (`vendor/connection_pool/v3.0.3/test/test_connection_pool.rb`, `def test_with_timeout`) runs `Timeout.timeout(0.01) { pool.with { sleep 0.1 } }`, then expects `pool.available == 1` immediately. In trails `with`'s `ensure` has not yet checked the connection in, so the port is parked as `// BLOCKED: timeout-interrupts-blocked-body` in `packages/connection-pool/test/connection-pool.test.ts`.

ruby-compat already has the interrupt machinery:

- `Thread#raise` / `#kill` wake a body blocked in `Thread.blockingRegion` (`thread.ts`, `_unblockingFunctions`).
- `rbFSleep` and `ConditionVariable#wait` block through `blockingRegion`.

Two more effects, raised in review of trails#11416:

- The abandoned wait stays queued, so a `Queue#pop` that timed out still takes the next pushed item.
- The thread's unblocking function stays registered. If the body rescues the `Timeout::Error` and awaits something that is not a blocking region, `Thread#kill` wakes the abandoned wait, and `join` waits for a body nothing wakes.

`Thread#raise` cannot be called as it is: with no region registered it queues a pending interrupt that would fire later, and on the main thread the registered region may belong to another concurrent body.

## Acceptance criteria

- `Timeout.timeout` raises `Timeout::Error` into the current thread's blocked body, as `timeout.rb` does, instead of racing it. A body blocked in `blockingRegion` unwinds through its `finally` before `timeout` rejects.
- The connection-pool `with timeout` test is unparked and passes.
- A timed-out `Queue#pop` does not take a later item.
- `Thread#kill` then `join` settles for a body that rescued a `Timeout::Error` and awaits a plain promise.
- A concurrent body's blocked region on the same thread is not interrupted.
