---
title: "redis: add 9 missing API members in keyspace_notifications/channels.rb"
status: in-progress
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-api
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 180
priority: null
pr: trails#11604
claim: "2026-12-20T01:10:56Z"
assignee: "redis-api-inheritance-mismatches"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package redis --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `keyspace_notifications/channels.rb → keyspace-notifications/channels.ts`
  - keyspace → keyspace
  - keyevent → keyevent
  - subkeyspace → subkeyspace
  - subkeyevent → subkeyevent
  - subkeyspaceitem → subkeyspaceitem
  - subkeyspaceevent → subkeyspaceevent
  - glob_escape → globEscape
  - build → build
  - validate_db! → validateDbBang

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package redis --missing` no longer lists any of them.
