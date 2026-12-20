---
title: "redis: port 27 missing tests across 2 files"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 378
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`pnpm parity:test --package redis --missing --cached` on trails `3d2c9df2a7` reports these 27 Ruby tests with no TS counterpart.

- `distributed/transactions_test.rb → distributed/transactions.test.ts`
  - multi discard without watch
  - watch unwatch without clustering
  - watch with exception
  - watch unwatch
  - watch multi with block
  - watch without block then multi
  - watch multi then explicit unwatch
  - watch block multi then explicit unwatch
  - watch then two multi
  - watch then empty multi
  - watch then multi with failing command
  - watch then multi with exception in block
  - watch then multi with connection error in block
  - watch then multi keeps block error when unwatch fails
  - watch block with exception after watching another node
  - watch block with connection error after watching another node
  - watch block with connection error in nested watch block
- `redis/blocking_commands_test.rb → redis/blocking-commands.test.ts`
  - blmove disable client timeout
  - blmovem disable client timeout
  - bzmove disable client timeout
  - bzmove unblocks when a member arrives
  - blmovem unblocks when enough elements arrive
  - blpop disable client timeout
  - brpop disable client timeout
  - brpoplpush disable client timeout
  - brpoplpush in transaction
  - brpoplpush in pipeline

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
