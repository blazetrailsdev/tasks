---
title: "redis: port 30 missing tests from redis/transactions_test.rb"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 420
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`pnpm parity:test --package redis --missing --cached` on trails `3d2c9df2a7` reports these 30 Ruby tests with no TS counterpart.

- `redis/transactions_test.rb → redis/transactions.test.ts`
  - multi discard
  - multi exec with a block
  - multi exec with a block doesn t return replies for multi and exec
  - multi in pipeline
  - assignment inside multi exec block
  - assignment inside multi exec block with delayed command errors
  - assignment inside multi exec block with immediate command errors
  - raise immediate errors in multi exec
  - transformed replies as return values for multi exec block
  - transformed replies inside multi exec block
  - raise command errors when reply is not transformed
  - empty multi exec
  - raise command errors when reply is transformed from int to boolean
  - raise command errors when reply is transformed from ok to boolean
  - raise command errors when reply is transformed to float
  - raise command errors when reply is transformed to floats
  - raise command errors when reply is transformed to hash
  - raise command errors when accessing futures after multi exec
  - multi with a block yielding the client
  - multi with interrupt preserves client
  - raise command error when exec fails
  - watch
  - watch with an unmodified key
  - watch with an unmodified key passed as array
  - watch with a modified key
  - watch with a modified key passed as array
  - watch with a block and an unmodified key
  - watch with a block and a modified key
  - watch with a block that raises an exception
  - unwatch with a modified key

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
