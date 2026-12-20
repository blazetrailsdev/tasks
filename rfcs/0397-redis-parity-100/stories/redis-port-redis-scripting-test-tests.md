---
title: "redis: port 21 missing tests from redis/scripting_test.rb"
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

- `redis/scripting_test.rb → redis/scripting.test.ts`
  - script exists
  - script flush
  - script kill
  - eval
  - eval with options hash
  - evalsha
  - evalsha no script
  - evalsha with options hash
  - function load
  - function list
  - function list with options
  - function delete
  - function flush
  - function dump and restore
  - function stats
  - function kill
  - fcall
  - fcall with options hash
  - fcall unknown function
  - fcall ro
  - fcall in pipeline

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
