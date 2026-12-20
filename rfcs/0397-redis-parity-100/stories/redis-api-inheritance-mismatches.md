---
title: "redis: add 1 missing API members in Inheritance mismatches"
status: blocked
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-api
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: "2026-12-20T01:10:56Z"
assignee: "redis-api-inheritance-mismatches"
blocked-by: "story port-redis-client-and-rebase-redis-on-it (RedisClient superclass is unported; that story awaits operator decision)"
closed-reason: null
---

## Context

`pnpm parity:api --package redis --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `Inheritance mismatches`
  - client.ts:Client: ruby<RedisClient> ts<(none)>

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package redis --missing` no longer lists any of them.
