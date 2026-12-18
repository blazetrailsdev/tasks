---
title: "ruby-compat: Monitor is owned by the async call chain where MRI's is owned by the Fiber"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: fiber-semantics test only"
---

## Context

MRI's `Monitor` is owned by a **Fiber**: `mc_owner_p` is `mc->owner == rb_fiber_current()`
(`vendor/ruby/v3.3.11/ext/monitor/monitor.c:54-56`) and `monitor_enter` writes
`rb_fiber_current()` (`:76-81`). So a second Fiber on the same thread blocks on a held
`Monitor`, and that is what `test_lock_thread_allow_fiber_reentrency`
(`vendor/rails/v8.0.2/activerecord/test/cases/connection_pool_test.rb:1026-1037`) pins:
`connection.lock_thread = ActiveSupport::IsolatedExecutionState.context` swaps the adapter
lock for `ThreadLoadInterlockAwareMonitor`, which is owned by the Thread
(`vendor/rails/v8.0.2/activesupport/lib/active_support/concurrency/load_interlock_aware_monitor.rb:36-71`),
so a nested `connection.transaction` run from an `Enumerator#next` Fiber re-enters.

ruby-compat's `synchronize` (`packages/ruby-compat/src/monitor.ts`) keys ownership on an
async-context `Symbol`, which every promise started inside the held block inherits, a
ruby-compat `Fiber` included. Its JSDoc says "Ruby's monitor is owned by a thread", which
is not what `monitor.c` does. The consequence, measured on trails#8818: the ported test in
`packages/activerecord/src/connection-pool.test.ts` (`ConnectionPoolThreadTest`) also passes
with `connection.setLockThread(Fiber.current())`, the `LoadInterlockAwareMonitor` arm, where
MRI would block. The test cannot fail the way Rails' can.

## Converged shape

`Monitor`'s owner is `Fiber.current()` (`monitor.c:56`): a `synchronize` entered from a
different ruby-compat `Fiber` of the same thread waits for the holder, and one entered from
the owning Fiber re-enters. `ThreadLoadInterlockAwareMonitor` keeps its Thread owner.

## Converged so far

Checked against trails `5cb66df290` on 2026-12-14.

- `monitor.ts` records `Fiber.current()` as the owner, cites `monitor.c`, and its JSDoc says so.
- `currentOwner` (`packages/ruby-compat/lib/monitor.ts:50-52`) still prefers the async chain's owner. A second `Fiber` started inside a held `synchronize` enters at once where MRI blocks.

## Acceptance criteria

- [ ] A second `Fiber` of the same thread waits on a held `Monitor` and the owner re-enters, shown by a ruby-compat test.
- [ ] `lock thread allow fiber reentrency` fails (times out) when its `setLockThread` argument is changed to `Fiber.current()`, verified once by hand, and passes as written.
- [ ] The pool, transaction-manager and adapter-lock tests stay green.
