---
title: "redis: port 28 missing tests across 3 files"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 392
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`pnpm parity:test --package redis --missing --cached` on trails `3d2c9df2a7` reports these 28 Ruby tests with no TS counterpart.

- `distributed/commands_requiring_clustering_test.rb → distributed/commands-requiring-clustering.test.ts`
  - rename
  - renamenx
  - lmove
  - brpoplpush
  - rpoplpush
  - smove
  - sinter
  - sinterstore
  - sunion
  - sunionstore
  - sdiff
  - sdiffstore
  - sort
  - sort with an array of gets
  - sort with store
  - sort ro
  - sort ro with an array of gets
  - sort with get hash returns the element itself
  - sort ro with get hash returns the element itself
  - sort with by nosort keeps insertion order
  - sort ro with by nosort keeps insertion order
  - bitop
- `distributed/connection_handling_test.rb → distributed/connection-handling.test.ts`
  - ping
  - select
- `distributed/distributed_test.rb → distributed/distributed.test.ts`
  - handle multiple servers
  - add nodes
  - pipelining commands cannot be distributed
  - unknown commands does not work by default

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
