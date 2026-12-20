---
title: "redis: port 19 missing tests across 3 files"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 266
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`pnpm parity:test --package redis --missing --cached` on trails `3d2c9df2a7` reports these 19 Ruby tests with no TS counterpart.

- `distributed/himport_test.rb → distributed/himport.test.ts`
  - himport prepare returns ok
  - himport discard semantics
  - himport discard all counts
  - prepare fans out to all nodes
  - prepare called directly on a node does not cover the ring
  - discard fans out
  - key tags route himport set
  - add node receives registered fieldsets
  - add node replays snapshotted field names
  - add node does not receive discarded fieldsets
  - himport set recovers per node
- `distributed/persistence_control_commands_test.rb → distributed/persistence-control-commands.test.ts`
  - save
  - bgsave
  - lastsave
- `distributed/publish_subscribe_test.rb → distributed/publish-subscribe.test.ts`
  - subscribe and unsubscribe
  - subscribe and unsubscribe with tags
  - subscribe within subscribe
  - other commands within a subscribe
  - subscribe without a block

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
