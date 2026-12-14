---
title: "timeout-timeout-raises-into-the-blocked-block"
status: draft
updated: 2026-12-14
rfc: "0154-ruby-compat-surfaced-deviations"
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
closed-reason: null
---

## Context

`Timeout.timeout` (`packages/ruby-compat/lib/timeout.ts`) races its block against a timer and leaves the block to settle unobserved. MRI raises the timeout into the thread running the block (`vendor/ruby/v3.3.11/lib/timeout.rb:83`, the `Request` built from `Thread.current` at `:180`), so a blocked body unwinds and runs its `ensure`.

Two consequences when the block is parked in a `Thread.blockingRegion` (`Queue#pop`, `Thread.stop`, `Kernel#sleep`, a mutex, semaphore or condition wait):

- The abandoned wait stays queued. A `Queue#pop` that timed out still takes the next pushed item.
- The thread's unblocking function (`_unblockingFunctions` in `packages/ruby-compat/lib/thread.ts`) stays registered. If the body then rescues the `Timeout::Error` and awaits something that is not a blocking region, `Thread#kill` wakes the abandoned wait, and `Thread#join` waits for a body nothing wakes.

No framework caller reaches this: `net/http.ts`, `net/protocol.ts` and `vite-assets.ts` each time out a socket call, not a blocking region. Raised in review of trails#11416.

`Thread#raise` cannot be called as it is: with no region registered it queues a pending interrupt that would fire later, and on the main thread the registered region may belong to another concurrent body.

## Acceptance criteria

- [ ] When `Timeout.timeout` expires while its block is blocked in a `Thread.blockingRegion`, the error is raised there, the block's `ensure` runs, and the wait is dequeued.
- [ ] A test pins that a timed-out `Queue#pop` does not take a later item.
- [ ] A test pins that `Thread#kill` then `join` settles for a body that rescued a `Timeout::Error` and awaits a plain promise.
- [ ] A concurrent body's blocked region on the same thread is not interrupted.
