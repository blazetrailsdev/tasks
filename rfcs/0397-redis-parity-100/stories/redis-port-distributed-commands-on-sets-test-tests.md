---
title: "redis: port 12 missing tests from distributed/commands_on_sets_test.rb"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 168
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`pnpm parity:test --package redis --missing --cached` on trails `3d2c9df2a7` reports these 12 Ruby tests with no TS counterpart.

- `distributed/commands_on_sets_test.rb → distributed/commands-on-sets.test.ts`
  - smove
  - sinter
  - sinterstore
  - sunion
  - sunionstore
  - sdiff
  - sdiffstore
  - sdiffcard with keys on different nodes
  - sunioncard with keys on different nodes
  - sintercard with keys on different nodes
  - sscan
  - sscan each

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
