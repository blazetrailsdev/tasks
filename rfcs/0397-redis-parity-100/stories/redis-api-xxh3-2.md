---
title: "redis: add 12 missing API members in xxh3.rb (part 2/2)"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-api
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 240
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`pnpm parity:api --package redis --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `xxh3.rb → xxh3.ts (part 2/2)`
  - len_4to8_64b → len4to864b
  - len_9to16_64b → len9to1664b
  - mix16b → mix16b
  - len_17to128_64b → len17to12864b
  - len_129to240_64b → len129to24064b
  - hash_long_64b → hashLong64b
  - hash_long_internal_loop → hashLongInternalLoop
  - accumulate → accumulate
  - accumulate_512 → accumulate512
  - scramble_acc → scrambleAcc
  - finalize_long_64b → finalizeLong64b
  - merge_accs → mergeAccs

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package redis --missing` no longer lists any of them.
