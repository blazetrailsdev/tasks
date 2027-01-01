---
title: "adapter-lock-fallback-thread-arm-and-overlap"
status: blocked
updated: 2026-12-13
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11392
claim: "2026-12-13T02:19:58Z"
assignee: "adapter-lock-fallback-thread-arm-and-overlap"
blocked-by: "Operator decision on the third criterion; trails#11392 does the first two. On the fallback adapter two overlapping Monitor#synchronize flows are never excluded: the second enters while the first awaits. If they end in start order both reject with 'Overlapping async context scopes'; if the second ends first both fulfil, so the overlap is SILENT. A nested call after an await looks the same as an unrelated one, so waiting deadlocks the nested call and entering loses exclusion. Decide: accept this as a permanent limit, require every overlap to raise, or thread the owner explicitly."
closed-reason: null
---

## Context

Two remaining lock-ownership hazards on the browser's `fallback` async-context adapter, raised in review on trails#11315.

- `ThreadLoadInterlockAwareMonitor` (`packages/activesupport/lib/concurrency/load-interlock-aware-monitor.ts:~101`) looks up `Fiber.current()` again after an awaited block. On the fallback adapter the Fiber slot is restored as soon as the Fiber body returns synchronously, so a pinned connection (`setLockThread(Thread)`) can raise `ThreadError` on release, the same failure class trails#11315 fixed for the Fiber arm. Rails 8.1 builds `ActiveSupport::Concurrency::ThreadMonitor` here (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract_adapter.rb:193-203`), and `LoadInterlockAwareMonitor` is a deprecated alias of `::Monitor` (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/concurrency/load_interlock_aware_monitor.rb:9-16`).
- Without `AsyncLocalStorage`, `Monitor`'s `currentOwner` (`packages/ruby-compat/lib/monitor.ts:46-51`) answers whatever token is currently seated. An unrelated concurrent flow can then enter as "nested", and the fallback `restore` in `packages/ruby-compat/lib/async-context-adapter.ts` throws "Overlapping async context scopes are not supported…".

## Acceptance criteria

- [ ] Keep the operator ruling in `packages/activesupport/CLAUDE.md`, "A thread-owned lock is owned by the Fiber" (trails#9706): `mon_enter` / `mon_exit` record `Fiber.current`, so do not port `thread_monitor.rb`'s `@owner = Thread.current` literally. Instead, make the Thread arm's release independent of the `Fiber.current()` lookup after an await, for example by releasing with the owner recorded on entry, as `Monitor#synchronize` does. Converge onto Rails' `ThreadMonitor` name (`abstract_adapter.rb:197`) only where that keeps Fiber ownership.
- [ ] A trails test on the `fallback` adapter covers a Thread-locked adapter whose awaited block runs inside a Fiber. It fails on the current code and passes after the fix.
- [ ] A trails test on the `fallback` adapter runs two overlapping `synchronize` calls from unrelated flows. It raises in both end orders, and a nested `synchronize` in one flow still works.

## Ruling (operator, 2027-01-01)

On the `fallback` adapter, every overlap of two unrelated `synchronize` flows raises. None is silent, whichever flow ends first. Waiting is ruled out, because it deadlocks a nested call, and the owner is not passed explicitly.

A nested call after an await looks the same as an unrelated one there. If raising on every overlap would also break a valid nested call, stop and report it with the case. trails#11392 does the first two criteria.
