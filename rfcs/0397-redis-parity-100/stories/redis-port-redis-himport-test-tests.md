---
title: "redis: port 13 missing tests from redis/himport_test.rb"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 182
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`pnpm parity:test --package redis --missing --cached` on trails `3d2c9df2a7` reports these 13 Ruby tests with no TS counterpart.

- `redis/himport_test.rb → redis/himport.test.ts`
  - himport wire shape
  - fieldsets are connection scoped
  - himport set recovers after reconnect
  - himport set recovers after server side kill
  - himport set does not recover when disabled
  - himport set after discard does not auto prepare
  - recovery uses latest schema
  - recovery retries exactly once
  - dup preserves himport auto prepare opt out
  - himport set on dup client
  - pipelined prepare and set single batch
  - multi prepare and set
  - pipelined failed prepare fails dependent sets

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
