---
title: "redis-client-hash-ring-resolves-sentinel-nodes"
status: in-progress
updated: 2026-12-26
rfc: "0408-redis-client-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11878
claim: "2026-12-26T04:49:37Z"
assignee: "redis-client-hash-ring-resolves-sentinel-nodes"
blocked-by: null
closed-reason: null
---

## Context

`packages/redis-client/lib/hash-ring.ts:59`: the `RedisClient::HashRing` constructor reads `node.id ?? node.config.serverUrl` for each node, as `vendor/redis-client/v0.32.0/lib/redis_client/hash_ring.rb` `initialize` does (`id = node.id || node.config.server_url`). In Ruby `server_url` reads `host` and `port`, which query the sentinels on first read (`vendor/redis-client/v0.32.0/lib/redis_client/sentinel_config.rb:97-103`).

`SentinelConfig#host` and `#port` now read only the resolved server, so `RedisClient.ring(...)` (`packages/redis-client/lib/redis-client.ts:705`) over clients or pools whose sentinel config is unresolved raises a `TypeError`, where Ruby resolves it. Before, it silently hashed `name:6379`. A caller can `await config.resolve()` first; Ruby needs no such step.

The redis gem's side is done: `Distributed.new` and `Distributed#addNode` (`packages/redis/lib/distributed.ts`) await the resolution before `HashRing#addNode` hashes the id.

## Acceptance criteria

- `RedisClient.ring` over unresolved sentinel clients hashes each node's resolved `serverUrl`, by the `static new` shape of docs/porting/promises.md.
- A node with an `id` of its own is not resolved, as in Ruby.
- A test covers a ring over sentinel configs and fails on the current code.
