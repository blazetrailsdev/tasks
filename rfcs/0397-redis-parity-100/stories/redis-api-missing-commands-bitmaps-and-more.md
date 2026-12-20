---
title: "redis: add 13 missing API members across 3 files"
status: done
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-api
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 260
priority: null
pr: trails#11633
claim: "2026-12-20T18:20:50Z"
assignee: "redis-api-missing-commands-bitmaps-and-more"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package redis --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `commands/bitmaps.rb → commands/bitmaps.ts`
  - setbit → setbit
  - getbit → getbit
  - bitcount → bitcount
  - bitop → bitop
  - bitpos → bitpos
  - bitrangeintarray → bitrangeintarray
- `commands/bless.rb → commands/bless.ts`
  - bless_get → blessGet
  - bless_set → blessSet
  - bless_clear → blessClear
  - bless_scan → blessScan
  - bless_scan_each → blessScanEach
- `commands/cluster.rb → commands/cluster.ts`
  - cluster → cluster
  - asking → asking

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package redis --missing` no longer lists any of them.
