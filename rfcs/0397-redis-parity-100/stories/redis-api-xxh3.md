---
title: "redis: add 13 missing API members in xxh3.rb (part 1/2)"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-api
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 260
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`pnpm parity:api --package redis --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `xxh3.rb → xxh3.ts (part 1/2)`
  - hexdigest → hexdigest
  - hash64 → hash64
  - read_le32 → readLe32
  - read_le64 → readLe64
  - rotl64 → rotl64
  - swap64 → swap64
  - mul128_fold64 → mul128Fold64
  - xorshift64 → xorshift64
  - avalanche → avalanche
  - avalanche64 → avalanche64
  - rrmxmx → rrmxmx
  - len_0to16_64b → len0to1664b
  - len_1to3_64b → len1to364b

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package redis --missing` no longer lists any of them.
