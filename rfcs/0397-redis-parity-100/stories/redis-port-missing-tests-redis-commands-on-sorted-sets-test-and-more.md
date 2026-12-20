---
title: "redis: port 29 missing tests across 3 files"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 406
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`pnpm parity:test --package redis --missing --cached` on trails `3d2c9df2a7` reports these 29 Ruby tests with no TS counterpart.

- `redis/commands_on_sorted_sets_test.rb → redis/commands-on-sorted-sets.test.ts`
  - floatify handles nan
  - zscore with a nan reply
  - zincrby with a nan reply
  - zrange with scores with a nan reply
- `redis/commands_on_value_types_test.rb → redis/commands-on-value-types.test.ts`
  - del
  - del with array argument
  - unlink
  - unlink with array argument
  - randomkey
  - rename
  - renamenx
  - dbsize
  - flushdb
  - flushall
  - migrate
- `redis/connection_handling_test.rb → redis/connection-handling.test.ts`
  - id
  - ping
  - select
  - quit
  - close
  - disconnect
  - shutdown
  - shutdown with options
  - shutdown with abort
  - shutdown with error
  - slaveof
  - bgrewriteaof
  - config get
  - config set

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
