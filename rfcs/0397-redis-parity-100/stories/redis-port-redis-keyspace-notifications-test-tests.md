---
title: "redis: port 10 missing tests from redis/keyspace_notifications_test.rb"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 140
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`pnpm parity:test --package redis --missing --cached` on trails `3d2c9df2a7` reports these 10 Ruby tests with no TS counterpart.

- `redis/keyspace_notifications_test.rb → redis/keyspace-notifications.test.ts`
  - receives keyspace event for set
  - receives expired event via keyevent
  - dsl layer psubscribe with parser
  - receives subkeyspace for hset fields
  - receives subkeyevent for hdel
  - receives subkeyspaceitem for single field
  - receives subkeyspaceevent with key pattern
  - hash field expiration emits subkeys
  - subkeyspaceitem treats glob keys literally
  - subkey flags require the type flag

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
