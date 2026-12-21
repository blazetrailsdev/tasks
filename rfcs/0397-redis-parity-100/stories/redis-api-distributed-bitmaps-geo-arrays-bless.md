---
title: "redis-api-distributed-bitmaps-geo-arrays-bless"
status: in-progress
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps: ["redis-test-helper-harness"]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11643
claim: "2026-12-20T23:20:49Z"
assignee: "redis-api-distributed-bitmaps-geo-arrays-bless"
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
- [ ] Port `vendor/redis/v6.1.1/test/distributed/commands_on_geo_test.rb` (11 tests) and `distributed/commands_on_bless_test.rb` (3 tests) into `packages/redis/test/distributed/`, keeping the Ruby names verbatim.
