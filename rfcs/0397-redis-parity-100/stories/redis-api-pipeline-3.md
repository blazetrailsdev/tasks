---
title: "redis: add 19 missing API members in pipeline.rb (part 3/8)"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-api
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 380
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`pnpm parity:api --package redis --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `pipeline.rb → pipeline.ts (part 3/8)`
  - geosearchstore → geosearchstore
  - geodist → geodist
  - \_geoarguments → \_geoarguments
  - pfadd → pfadd
  - pfcount → pfcount
  - pfmerge → pfmerge
  - lmovem → lmovem
  - blmovem → blmovem
  - \_movem_amount_args → \_movemAmountArgs
  - json_set → jsonSet
  - json_get → jsonGet
  - json_mset → jsonMset
  - json_mget → jsonMget
  - json_del → jsonDel
  - json_forget → jsonForget
  - json_clear → jsonClear
  - json_merge → jsonMerge
  - json_arrappend → jsonArrappend
  - json_arrindex → jsonArrindex

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package redis --missing` no longer lists any of them.
