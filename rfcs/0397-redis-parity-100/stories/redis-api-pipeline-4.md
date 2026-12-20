---
title: "redis: add 19 missing API members in pipeline.rb (part 4/8)"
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

- `pipeline.rb → pipeline.ts (part 4/8)`
  - json_arrinsert → jsonArrinsert
  - json_arrlen → jsonArrlen
  - json_arrpop → jsonArrpop
  - json_arrtrim → jsonArrtrim
  - json_numincrby → jsonNumincrby
  - json_type → jsonType
  - json_objkeys → jsonObjkeys
  - json_objlen → jsonObjlen
  - json_strlen → jsonStrlen
  - json_strappend → jsonStrappend
  - json_toggle → jsonToggle
  - json_debug_memory → jsonDebugMemory
  - json_path? → isJsonPath
  - function → function
  - ft_create → ftCreate
  - create_index → createIndex
  - ft_search → ftSearch
  - ft_info → ftInfo
  - ft_dropindex → ftDropindex

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package redis --missing` no longer lists any of them.
