---
title: "redis: port 23 missing tests from distributed/commands_on_sorted_sets_test.rb"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 322
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`pnpm parity:test --package redis --missing --cached` on trails `3d2c9df2a7` reports these 23 Ruby tests with no TS counterpart.

- `distributed/commands_on_sorted_sets_test.rb → distributed/commands-on-sorted-sets.test.ts`
  - zrangestore
  - zinter
  - zintercard with keys on different nodes
  - zinter with aggregate
  - zinter with weights
  - zinterstore
  - zinterstore with aggregate
  - zinterstore with weights
  - zlexcount
  - zpopmax
  - zpopmin
  - zrangebylex
  - zremrangebylex
  - zrevrangebylex
  - zscan
  - zunion
  - zunion with aggregate
  - zunion with weights
  - zunionstore
  - zunionstore with aggregate
  - zunionstore with weights
  - zdiff
  - zdiffstore

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
