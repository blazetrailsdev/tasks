---
title: "Thread.handleInterrupt skips the mask-chain walk when no interrupt is pending"
status: draft
updated: 2026-12-30
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Thread.handleInterrupt` (trails v0.1.0-alpha0.21, `packages/ruby-compat/lib/thread.ts:364`) does its full bookkeeping when no interrupt is pending, which is nearly always. Each call:

- calls `_executeInterrupts` (`:149`) twice, once on entry and once on exit. Each call spreads the thread, its bodies and the enclosing mask chain into a new array, and `_withEnclosing` (`:236`) builds that chain as another array;
- maps the thread and its bodies to their mask stacks, then splices each stack on exit;
- copies the outer mask stack.

A checkout from `ConnectionPool#with` makes two calls (`packages/connection-pool/lib/connection-pool.ts:122`, `:127`). A Sidekiq job makes four in all.

Measured on 2026-12-30 with trails 0.1.0-alpha0.21, three profiles of 30,000 no-op Sidekiq jobs at a 200 µs sampling interval. Shares are of busy main-thread time, median of the three:

| Function                                      | Share of the drain |
| --------------------------------------------- | -----------------: |
| `handleInterrupt`, self                       |               5.0% |
| `_withEnclosing`                              |               1.1% |
| `_executeInterrupts`                          |               1.0% |
| all of `handleInterrupt`'s helpers and itself |               7.7% |

The profiles are from a machine in use (load average about 15). A job takes 48.4 µs of CPU on a quiet c7i.4xlarge, so 7.7% is about 3.7 µs per job, or 0.9 µs per call. That is an estimate, and a ceiling: the masks must still be pushed and popped. Nothing has been prototyped.

`AsyncLocalStorage#run` is not in these figures. The two runs per `ConnectionPool#with` that trails#12004 left are out of scope.

## Acceptance criteria

- [ ] `Thread.handleInterrupt` does not walk the mask and body chains when no interrupt is pending for any thread or body, or the PR says which test rules that out.
- [ ] Interrupts raised before, during and after the block are deferred or delivered as before, for sync and async blocks, nested masks and concurrent bodies of one thread. The existing tests pass unchanged.
- [ ] The PR states CPU per call before and after, from a script that contains no Sidekiq code. `scripts/bench/connection-pool-with.mts` is one that exists. A null result closes the story.
