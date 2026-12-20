---
title: "redis: port 19 missing tests from redis/commands_on_geo_test.rb (part 1/2)"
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

- `redis/commands_on_geo_test.rb → redis/commands-on-geo.test.ts (part 1/2)`
  - geoadd with array params
  - geoadd with nx option
  - geoadd with xx option
  - geoadd with ch option
  - geoadd with both nx and xx
  - georadius with same params
  - georadius with sort
  - georadius with count
  - georadius with options count sort
  - georadius with count any
  - georadiusbymember with sort
  - georadiusbymember with count
  - georadiusbymember with options count sort
  - georadiusbymember with count any
  - geopos
  - geopos returns string coordinates on resp2
  - geopos returns float coordinates on resp3
  - geopos nonexistant location
  - geodist

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
