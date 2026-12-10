---
title: "timeout-interrupts-blocked-body"
status: draft
updated: 2026-12-10
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: []
deps:
  - thread-kill-unwinds-awaiting-body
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

`Timeout.timeout` (`vendor/ruby/v3.3.11/lib/timeout.rb:169`) raises `Timeout::Error` _into_ the running block. The block's `ensure` clauses therefore run before `timeout` returns.

`packages/ruby-compat/lib/timeout.ts:16-37` instead races the block against a timer with `Promise.race`. The timer rejects while the block is still running, and the block settles later without anyone observing it.

connection_pool's `test_with_timeout` (`vendor/connection_pool/v3.0.3/test/test_connection_pool.rb`, `def test_with_timeout`) runs `Timeout.timeout(0.01) { pool.with { sleep 0.1 } }`, then expects `pool.available == 1` immediately. In trails `with`'s `ensure` has not yet checked the connection in, so the port is parked as `// BLOCKED: timeout-interrupts-blocked-body` in `packages/connection-pool/test/connection-pool.test.ts`.

ruby-compat already has the interrupt machinery:

- `Thread#raise` / `#kill` wake a body blocked in `Thread.blockingRegion` (`thread.ts`, `_unblockingFunctions`).
- `rbFSleep` and `ConditionVariable#wait` block through `blockingRegion`.

## Acceptance criteria

- `Timeout.timeout` raises `Timeout::Error` into the current thread's blocked body, as `timeout.rb` does, instead of racing it. A body blocked in `blockingRegion` unwinds through its `finally` before `timeout` rejects.
- The connection-pool `with timeout` test is unparked and passes.
