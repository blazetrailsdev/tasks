---
title: "RedisCacheStore builds an unpooled Redis::Distributed over sentinels"
status: in-progress
updated: 2026-12-26
rfc: "0408-redis-client-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11888
claim: "2026-12-26T14:14:41Z"
assignee: "redis-cache-store-unpooled-distributed-over-sentinels"
blocked-by: null
closed-reason: null
---

## Context

`RedisCacheStore`'s constructor
(`packages/activesupport/lib/cache/redis-cache-store.ts:166-168`) raises
`ArgumentError("Redis::Distributed over sentinels requires a connection pool")`
when it is given `pool: false`, several `url`s and `sentinels`. Rails has no such
refusal: `vendor/rails/v8.1.4.1/activesupport/lib/active_support/cache/redis_cache_store.rb:162-166`
assigns `@redis = self.class.build_redis(**redis_options)` and
`build_redis_distributed_client` (`:95-99`) adds each node.

trails#11878 added the refusal. `Redis::Distributed#add_node`
(`vendor/redis/v6.1.1/lib/redis/distributed.rb:45-56`) hashes the node by its id,
which for a sentinel node needs an awaited resolution, so `buildRedis` answers a
promise there. The pooled path awaits it in the pool; the constructor cannot, and
`parity:promises` refuses a promise held by a constructor.

## Acceptance criteria

- `RedisCacheStore` with `pool: false`, several URLs and `sentinels` builds a
  store that reads and writes, and the `ArgumentError` is deleted.
- Nodes are still hashed by their resolved id, and `parity:promises` passes. See
  docs/porting/promises.md for the awaited `static new` shape; its callers, such
  as `Cache.lookupStore`, are part of the design to settle.
- The test in `redis-cache-store.trails.test.ts` that asserts the refusal asserts
  the working store instead.
