---
title: "redis: port 8 missing tests from redis/keyspace_notifications/notification_test.rb"
status: in-progress
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 112
priority: null
pr: trails#11604
claim: "2026-12-20T01:10:56Z"
assignee: "redis-api-inheritance-mismatches"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package redis --missing --cached` on trails `3d2c9df2a7` reports these 8 Ruby tests with no TS counterpart.

- `redis/keyspace_notifications/notification_test.rb → redis/keyspace-notifications/notification.test.ts`
  - readers
  - value equality
  - to h
  - subkey convenience
  - subkey family predicate
  - subkeys frozen
  - deeply frozen
  - freezing does not mutate caller arguments

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
