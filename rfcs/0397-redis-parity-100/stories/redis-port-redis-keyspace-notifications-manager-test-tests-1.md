---
title: "redis: port 23 missing tests from redis/keyspace_notifications/manager_test.rb (part 1/2)"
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

- `redis/keyspace_notifications/manager_test.rb → redis/keyspace-notifications/manager.test.ts (part 1/2)`
  - dispatches typed notification to pattern handler
  - typed subscription helpers
  - pattern subscription receives matching channels
  - default handler receives unrouted patterns
  - error handler receives non notification messages and loop survives
  - error handler receives handler exceptions and loop survives
  - subscribe blocks until confirmed
  - dynamic subscribe and unsubscribe while running
  - resubscribing a pattern replaces its handler
  - unsubscribe of unknown pattern is a noop
  - unsubscribing all stops listener and resubscribe restarts it
  - close is idempotent and stops delivery
  - close from within handler does not deadlock
  - manager uses dedicated connection
  - auto resubscribe after connection loss
  - restarting a dead listener replays every registered pattern
  - restarting a dead listener fires on reconnect
  - close racing the listeners session teardown is safe
  - restart dead listener revives surviving registrations
  - subscribed client write after close raises subscription error
  - invalid reconnect attempts fail at construction
  - replay rejected pattern is evicted and survivors recover
  - replay rejection of the probing sessions opening pattern is evicted

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
