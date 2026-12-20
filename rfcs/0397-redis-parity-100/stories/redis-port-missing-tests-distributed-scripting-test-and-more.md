---
title: "redis: port 16 missing tests across 2 files"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 224
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`pnpm parity:test --package redis --missing --cached` on trails `3d2c9df2a7` reports these 16 Ruby tests with no TS counterpart.

- `distributed/scripting_test.rb → distributed/scripting.test.ts`
  - script exists
  - script flush
  - script kill
  - eval
  - eval with options hash
  - evalsha
  - evalsha with options hash
  - function
  - function runs once per physical server
  - function dedups sentinel backed nodes
  - function kill when idle
  - function kill tolerates idle nodes
  - fcall
  - fcall ro
- `distributed/sorting_test.rb → distributed/sorting.test.ts`
  - sort
  - sort ro

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
