---
title: "redis: port 18 missing tests from sentinel/sentinel_test.rb"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 252
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`pnpm parity:test --package redis --missing --cached` on trails `3d2c9df2a7` reports these 18 Ruby tests with no TS counterpart.

- `sentinel/sentinel_test.rb → sentinel/sentinel.test.ts`
  - sentinel master role connection
  - sentinel slave role connection
  - without reconnect
  - the client can connect to available slaves
  - the client raises error when there is no available slaves
  - sentinel failover
  - sentinel failover prioritize healthy sentinel
  - sentinel with non sentinel options
  - authentication for sentinel
  - authentication for sentinel and redis
  - authentication with acl
  - sentinel role mismatch
  - sentinel retries
  - pipelined translates command errors
  - multi translates command errors
  - watch translates command errors
  - pipelined multi and watch translate connection errors
  - watch does not unwatch after a connection error in multi

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
