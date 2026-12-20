---
title: "redis: port 19 missing tests from redis/commands_on_geo_test.rb (part 2/2)"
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

- `redis/commands_on_geo_test.rb → redis/commands-on-geo.test.ts (part 2/2)`
  - geodist with nonexistant location
  - geohash
  - geohash with nonexistant location
  - geosearch with frommember
  - geosearch with fromlonlat
  - geosearch with byradius
  - geosearch with bybox
  - geosearch with sort
  - geosearch with count
  - geosearch with count any
  - geosearch with withcoord withdist withhash
  - geosearch withcoord returns string coordinates on resp2
  - geosearch withcoord returns float coordinates on resp3
  - geosearchstore with frommember
  - geosearchstore with fromlonlat
  - geosearchstore with byradius
  - geosearchstore with bybox
  - geosearchstore with sort and count
  - geosearchstore with storedist

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
