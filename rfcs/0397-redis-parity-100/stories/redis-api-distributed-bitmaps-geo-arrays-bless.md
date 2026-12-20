---
title: "redis-api-distributed-bitmaps-geo-arrays-bless"
status: draft
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#11633 ported `Redis::Commands::{Arrays,Bitmaps,Bless,Cluster,Geo,HyperLogLog}` into `packages/redis/lib/commands/*.ts`. `Redis::Distributed` defines its own versions of these commands, and `packages/redis/lib/distributed.ts` still lacks them (`pnpm parity:api --package redis --missing` lists them under `distributed.rb`):

- `vendor/redis/v6.1.1/lib/redis/distributed.rb:543-578`
- `vendor/redis/v6.1.1/lib/redis/distributed.rb:1377-1418`
- `vendor/redis/v6.1.1/lib/redis/distributed.rb:1652-1788`. Here `bless_scan` raises `CannotDistribute`, and `bless_scan_each` walks every node.

## Acceptance criteria

- [ ] Port each of these `Redis::Distributed` methods into `distributed.ts`, mirroring its node routing and its `CannotDistribute` raises.
- [ ] `pnpm parity:api --package redis --missing` no longer lists them under `distributed.rb`.
