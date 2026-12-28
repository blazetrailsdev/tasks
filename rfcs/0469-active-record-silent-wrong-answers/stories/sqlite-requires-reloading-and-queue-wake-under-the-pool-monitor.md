---
title: "sqlite-requires-reloading-and-queue-wake-under-the-pool-monitor"
status: in-progress
updated: 2026-12-28
rfc: "0469-active-record-silent-wrong-answers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11988
claim: "2026-12-28T14:18:44Z"
assignee: "0469-active-record-silent-wrong-answers-691b"
blocked-by: null
closed-reason: null
---

## Context

`SQLite3Adapter#requires_reloading?` answers `true` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/sqlite3_adapter.rb:191`). trails defines `isRequiresReloading()` returning `false` (`packages/activerecord/lib/connection-adapters/sqlite3-adapter.ts:258`), which overrides nothing: the pool reads `requiresReloading()` (`packages/activerecord/lib/connection-adapters/abstract-adapter.ts:1544`). So `clearReloadableConnections` never reloads a SQLite connection.

Renaming it to `override requiresReloading()` returning `true` hangs `disconnect and clear reloadable connections are able to preempt other waiting threads` (`packages/activerecord/test/cases/connection-pool.test.ts:758` and `:1798`), because of a race the rename exposes:

- `clearReloadableConnections` (`packages/activerecord/lib/connection-adapters/abstract/connection-pool.ts:621`) checks each connection in, which signals a waiter, then awaits `disconnectBang` inside the pool monitor.
- The waiter in `Queue#waitPoll` (`packages/activerecord/lib/connection-adapters/abstract/connection-pool/queue.ts`) wakes in that gap, finds the connection still queued, and takes it. The pool then drops the connection. The waiter checks it back in later, and the pool has no capacity left for the next lease.

In Ruby the queue's lock is the pool's monitor, so `@cond.wait` (`connection_pool/queue.rb:132`) releases it and must take it back before `remove if any?` (`:134`). By then `@available.clear` has run. `disconnect` has the same gap and survives only because it clears `@leases`.

## Acceptance criteria

- A woken `waitPoll` takes the pool's monitor back before it reads the queue, and waiting releases the monitor when the waiter holds it (`attempt_to_checkout_all_existing_connections` polls inside it).
- `packages/activerecord/CLAUDE.md`, "The pool monitor guards only sections that span an `await`", says the queue's wait is such a section.
- `SQLite3Adapter` overrides `requiresReloading` and answers `true`; the two preempt tests pass.
- The Proxy forcing `requiresReloading` in `packages/activerecord/test/cases/sqlite-adapter.trails.test.ts` is replaced by a plain adapter.
- `activerecord.dualSpelling` in `packages/activerecord/parity/dead-port-mark.json` drops by one.
