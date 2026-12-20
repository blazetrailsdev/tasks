---
title: "redis: port 21 missing tests from redis/internals_test.rb (part 2/2)"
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

- `redis/internals_test.rb → redis/internals.test.ts (part 2/2)`
  - lib name does not affect plain redis client configs
  - time
  - connection timeout
  - missing socket
  - retry by default
  - dont retry when wrapped in without reconnect
  - retry only once when read raises econnreset
  - retry with custom reconnect attempts
  - retry with custom reconnect attempts can still fail
  - retry with custom reconnect attempts and exponential backoff
  - retry pipeline first command
  - retry on write error by default
  - dont retry on write error when wrapped in without reconnect
  - connecting to unix domain socket
  - bubble timeout without retrying
  - client options
  - resolves localhost
  - connect ipv4
  - connect ipv6
  - can be duped to create a new connection
  - reconnect on readonly errors

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
