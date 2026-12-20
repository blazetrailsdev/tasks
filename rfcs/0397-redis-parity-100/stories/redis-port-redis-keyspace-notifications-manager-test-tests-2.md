---
title: "redis: port 23 missing tests from redis/keyspace_notifications/manager_test.rb (part 2/2)"
status: in-progress
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 322
priority: null
pr: trails#11622
claim: "2026-12-20T15:42:22Z"
assignee: "redis-api-keyspace-notifications-manager"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package redis --missing --cached` on trails `3d2c9df2a7` reports these 23 Ruby tests with no TS counterpart.

- `redis/keyspace_notifications/manager_test.rb → redis/keyspace-notifications/manager.test.ts (part 2/2)`
  - stale in handler marker does not misdirect the next sessions rejection
  - unsubscribe from within handler is immediate
  - transient in handler subscription leaves no residue
  - subscribe from within handler takes effect
  - replacing the last subscription from within a handler
  - concurrent unsubscribe and resubscribe stay consistent
  - subscribe during reconnect backoff triggers immediate reconnect
  - blockless writes tolerate a torn down pubsub connection
  - server rejected subscribe raises promptly and spares other patterns
  - completed unsubscribe marks its registration dead
  - close interrupts a reconnect backoff
  - replacing a confirmed pattern waits for a fresh acknowledgment
  - in handler rejection is attributed by issue order not map position
  - rejected blocking subscribe is not blamed on in handler batches
  - error handler observes the dead session as unsubscribed
  - in handler rejection after acked blocking subscribe converges in one session
  - empty reconnect schedule disables reconnection
  - an earlier commands ack does not satisfy a later resubscribes wait
  - reissues are bounded per session while the listener is delayed
  - owned client never runs the source clients transport retries
  - acked in handler batch is not blamed for a later batches rejection
  - failed resubscribe rollback keeps the live confirmation visible
  - attributed rejection marks replaced registrations dead for rollbacks

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
