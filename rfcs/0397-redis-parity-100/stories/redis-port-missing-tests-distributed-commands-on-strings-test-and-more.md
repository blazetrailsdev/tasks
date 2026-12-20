---
title: "redis: port 21 missing tests across 2 files"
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

- `distributed/commands_on_strings_test.rb → distributed/commands-on-strings.test.ts`
  - mget
  - mget mapped
  - mset
  - lcs with keys on different nodes
  - mset mapped
  - msetnx
  - msetnx mapped
  - bitop
  - mapped mget in a pipeline returns hash
  - bitfield
- `distributed/commands_on_value_types_test.rb → distributed/commands-on-value-types.test.ts`
  - del
  - del with array argument
  - unlink
  - unlink with array argument
  - randomkey
  - rename
  - renamenx
  - dbsize
  - flushdb
  - migrate
  - copy

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
