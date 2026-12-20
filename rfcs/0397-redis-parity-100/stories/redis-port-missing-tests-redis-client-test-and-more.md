---
title: "redis: port 18 missing tests across 2 files"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 252
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`pnpm parity:test --package redis --missing --cached` on trails `3d2c9df2a7` reports these 18 Ruby tests with no TS counterpart.

- `redis/client_test.rb → redis/client.test.ts`
  - call
  - call with arguments
  - with block
  - call integers
  - call raise
  - error translate subclasses
  - error translate subclasses with a frozen mapping
  - mixed encoding
- `redis/commands_on_bless_test.rb → redis/commands-on-bless.test.ts`
  - bless wire shape
  - bless set and clear boolify zero
  - bless scan rejects non integer count
  - bless scan each returns enumerator without block
  - bless scan
  - bless scan with count
  - bless scan each
  - bless scan each with no blessed keys
  - bless in pipeline
  - bless in multi

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
