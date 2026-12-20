---
title: "redis: port 21 missing tests from redis/internals_test.rb (part 1/2)"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 294
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`pnpm parity:test --package redis --missing --cached` on trails `3d2c9df2a7` reports these 21 Ruby tests with no TS counterpart.

- `redis/internals_test.rb → redis/internals.test.ts (part 1/2)`
  - falls back to resp2 when hello is unsupported
  - warns once when falling back to resp2
  - pipelined falls back to resp2 when hello is unsupported
  - inherit socket is preserved after resp2 fallback
  - subscribe falls back to resp2 when hello is unsupported
  - send blocking command translates redis client errors
  - without reconnect falls back to resp2 when hello is unsupported
  - keeps resp3 when hello succeeds
  - large payload
  - recovers from failed commands
  - raises on protocol errors
  - redis connected?
  - timeout
  - lib name set via client setinfo
  - lib name includes downstream driver info
  - lib name reported for every driver info shape
  - lib name rejected by the server is tolerated
  - lib name rejects invalid driver info types
  - lib name marker follows the official suffix convention
  - lib name can be disabled with driver info false
  - lib name reported for sentinel clients

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
