---
title: "redis: port 16 missing tests from redis/pipelining_commands_test.rb (part 2/2)"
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

- `redis/pipelining_commands_test.rb → redis/pipelining-commands.test.ts (part 2/2)`
  - returning the result of an empty pipeline
  - nesting pipeline blocks
  - info in a pipeline returns hash
  - config get in a pipeline returns hash
  - hgetall in a pipeline returns hash
  - zpopmax in a pipeline produces future
  - set with ifeq in a pipeline returns boolean
  - error in a multi in a non raising pipeline
  - exec error in a non raising pipeline
  - hgetall in a multi in a pipeline returns hash
  - keys in a pipeline
  - pipeline yields a connection
  - pipelined connection preserves positional futures
  - nested transaction preserves client defaults
  - pipeline select
  - pipeline interrupt preserves client

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
