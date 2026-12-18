---
title: "Thread#kill cannot reach a thread body past its first await on the fallback async-context adapter"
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
closed-reason: "triage 2026-12-18: fallback-adapter only, out of scope"
---

## Context

On the `fallback` async-context adapter (`packages/ruby-compat/lib/async-context-adapter.ts`, `createFallbackAdapter`), a `Thread` body loses its seat. `fork` (around lines 115-125) restores the outer seat once the body has returned its promise. So after the body's first `await`, `Thread.current()` reads `Thread.main` (or whatever flow seated last). Two things follow:

- `Thread#kill` cannot interrupt the body. `Thread.blockingRegion` (`packages/ruby-compat/lib/thread.ts`) registers the unblocking function and checks pending interrupts on `Thread.current()`, which is the wrong thread. MRI interrupts the target wherever it is (`rb_threadptr_interrupt`, `vendor/ruby/v3.3.11/thread.c`).
- `Thread.current.thread_variable_*` and `IsolatedExecutionState` read the wrong thread's state past the first await.

This was reproduced in review of trails#11331, with `asyncContextAdapterConfig.adapter = "fallback"`:

1. `new Reaper(pool, 0.02).run()`, wait about 4 ticks.
2. `await Reaper.discardPool(pool)`, which does `t.kill; t.join` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/connection_pool/reaper.rb:66`).
3. The reaper is not stopped. At its next tick it reads the deleted `_pools[frequency]`, and `selectBang` throws `TypeError: Cannot read properties of undefined (reading 'length')`, reported on stderr.

If a pool re-registers at that frequency first, the old reaper would read the new array and run beside the new reaper. That case was found by reading the code only; it has not been run.

The operator ruled on 2026-12-10 to defer this out of trails#11331, which converged the reaper tick, rather than fix it there.

## Acceptance criteria

- A `Thread`'s body keeps its seat across awaits on the `fallback` adapter, or `kill` / `raise` reach the target `Thread` by a path that does not depend on `Thread.current()`. Either way, `Thread#kill` interrupts a later `rbFSleep` in the killed body.
- A ruby-compat test on the `fallback` adapter: a thread that sleeps, awaits and sleeps again stops at the second sleep after `kill`.
- An activerecord test on the `fallback` adapter: after `Reaper.discardPool` of the last pool at a frequency, the reaper never ticks again.
