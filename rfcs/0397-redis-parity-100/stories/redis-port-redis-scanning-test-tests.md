---
title: "redis: port 25 missing tests from redis/scanning_test.rb"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`pnpm parity:test --package redis --missing --cached` on trails `3d2c9df2a7` reports these 25 Ruby tests with no TS counterpart.

- `redis/scanning_test.rb → redis/scanning.test.ts`
  - scan basic
  - scan count
  - scan match
  - scan type
  - scan each enumerator
  - scan each enumerator match
  - scan each enumerator type
  - scan each block
  - scan each block match
  - sscan each enumerator
  - sscan each enumerator match
  - sscan each enumerator block
  - sscan each enumerator block match
  - hscan with encoding
  - hscan novalues
  - hscan each enumerator
  - hscan each enumerator match
  - hscan each block
  - hscan each block match
  - hscan each block novalues
  - zscan with encoding
  - zscan each enumerator
  - zscan each enumerator match
  - zscan each block
  - zscan each block match

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
