---
title: "redis: port 16 missing tests from redis/pipelining_commands_test.rb (part 1/2)"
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

- `redis/pipelining_commands_test.rb → redis/pipelining-commands.test.ts (part 1/2)`
  - bulk commands
  - multi bulk commands
  - bulk and multi bulk commands mixed
  - multi bulk and bulk commands mixed
  - pipelined with an empty block
  - returning the result of a pipeline
  - assignment of results inside the block
  - assignment of results inside the block with errors
  - assignment of results inside the block without raising exception
  - assignment of results inside a nested block
  - nested pipelining returns without raising exception
  - futures raise when confused with something else
  - futures raise when trying to access their values too early
  - futures raise a new error each time they are accessed too early
  - futures raise when command errors and needs transformation
  - futures can be identified

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
