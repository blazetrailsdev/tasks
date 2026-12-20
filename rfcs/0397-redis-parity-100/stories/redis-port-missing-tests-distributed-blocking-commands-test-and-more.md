---
title: "redis: port 30 missing tests across 6 files"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 420
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`pnpm parity:test --package redis --missing --cached` on trails `3d2c9df2a7` reports these 30 Ruby tests with no TS counterpart.

- `distributed/blocking_commands_test.rb → distributed/blocking-commands.test.ts`
  - blmove raises
  - blpop raises
  - brpop raises
  - brpoplpush raises
- `distributed/commands_on_bless_test.rb → distributed/commands-on-bless.test.ts`
  - bless scan is not implemented
  - bless scan each returns enumerator without block
  - bless scan each
- `distributed/commands_on_geo_test.rb → distributed/commands-on-geo.test.ts`
  - geoadd with array params
  - geoadd with nx xx ch options
  - geohash
  - geopos
  - geodist
  - georadius
  - georadiusbymember
  - georadius with count any
  - geosearch
  - geosearchstore same node
  - geosearchstore cross node raises
- `distributed/commands_on_hashes_test.rb → distributed/commands-on-hashes.test.ts`
  - mapped hmget in a pipeline returns hash
- `distributed/commands_on_hyper_log_log_test.rb → distributed/commands-on-hyper-log-log.test.ts`
  - pfmerge
  - pfcount multiple keys diff nodes
- `distributed/commands_on_lists_test.rb → distributed/commands-on-lists.test.ts`
  - lmove
  - lmovem
  - lmovem count obo
  - lmovem count bulk
  - lmovem exactly
  - lmovem argument errors
  - lmovem with key tags
  - rpoplpush
  - brpoplpush

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
