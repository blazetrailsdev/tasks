---
title: "redis: add 16 missing API members across 2 files"
status: in-progress
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-api
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 320
priority: null
pr: trails#11617
claim: "2026-12-20T12:24:37Z"
assignee: "redis-api-keyspace-notifications-manager"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package redis --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `keyspace_notifications/parser.rb → keyspace-notifications/parser.ts`
  - parse → parse
  - parse_keyspace → parseKeyspace
  - parse_keyevent → parseKeyevent
  - parse_subkeyspace → parseSubkeyspace
  - parse_subkeyevent → parseSubkeyevent
  - parse_subkeyspaceitem → parseSubkeyspaceitem
  - parse_subkeyspaceevent → parseSubkeyspaceevent
  - read_length_prefixed → readLengthPrefixed
  - parse_subkey_list → parseSubkeyList
  - error → error
- `lib_identity.rb → lib-identity.ts`
  - connection_prelude → connectionPrelude
  - driver_info → driverInfo
  - ours? → isOurs
  - setinfo_commands → setinfoCommands
  - combine → combine
  - lib_name → libName

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package redis --missing` no longer lists any of them.
