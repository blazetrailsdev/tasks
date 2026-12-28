---
title: "with-connection-sync-borrows-a-connection-in-use"
status: closed
updated: 2026-12-28
rfc: "0296-activerecord"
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
closed-reason: "Duplicate of with-connection-sync-borrows-in-use-connection-through-private-queue-any. Carry one criterion over: a synchronous reader on a saturated pool must not raise ConnectionTimeoutError in the case trails#9858 fixed."
---

## Context

Found reviewing trails#11996, which records the operator's ruling of 2026-12-28 that synchronous connection leases stay. The ruling does not name this arm.

`ConnectionPool#withConnectionSync` (`packages/activerecord/lib/connection-adapters/abstract/connection-pool.ts:981-1002`) hands the block a connection another flow has checked out when the pool is full and that connection has no open transaction. trails#9858 added it: a synchronous call cannot wait for a check-in, so at pool 10 and 64 concurrent requests, synchronous reads raised `ConnectionTimeoutError`. The block must not go async (`RuntimeError`).

Rails never hands out a connection in use. `acquire_connection` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/connection_pool.rb:1163-1181`) polls, reaps, then waits.

Converged shape: `withConnectionSync` leases as `with_connection` does, with no borrow arm. The synchronous readers that reach a full pool (`toSql`, the sanitizers, `reflectionAdapter`) need only adapter facts or the caller's own lease, so they stop asking for a second connection.

## Acceptance criteria

- [ ] `withConnectionSync` has no borrow arm, and never answers a connection another flow holds.
- [ ] A synchronous reader on a saturated pool does not raise `ConnectionTimeoutError` in the case trails#9858 fixed.
- [ ] The paragraph on the borrow in `packages/activerecord/CLAUDE.md`, "Synchronous leases", is removed.
