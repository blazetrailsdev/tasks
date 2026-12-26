---
title: "SentinelConfig#host and #port read the resolved server, never a placeholder"
status: in-progress
updated: 2026-12-26
rfc: "0408-redis-client-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11878
claim: "2026-12-26T03:44:41Z"
assignee: "redis-client-large-bulk-replies-slower-than-ioredis"
blocked-by: null
closed-reason: null
---

## Context

`packages/redis-client/lib/sentinel-config.ts:281` and `:285`: `SentinelConfig#host` and `#port` answer the master's name and `6379` until the config has resolved. Ruby queries the sentinels on the first read: `def host; config.host; end` and `def port; config.port; end`, `vendor/redis-client/v0.32.0/lib/redis_client/sentinel_config.rb:97-103`, over the mutex-guarded `config` at `:160`.

A caller that reads them early gets a wrong address with no error. The early reader inside trails is redis's `Distributed`: `packages/redis/lib/hash-ring.ts:31` hashes `node.id` while its nodes are added, and `id` falls back to the client's `serverUrl` (`packages/redis/lib/redis.ts:149`; Ruby `vendor/redis/v6.1.1/lib/redis.rb:139`, `vendor/redis/v6.1.1/lib/redis/hash_ring.rb:29`). With an unresolved sentinel node the ring is keyed on `name:6379` where Ruby keys it on the resolved master, so the same key can map to a different node than it does in Ruby.

`serverKey`, `revalidate` and `connect` already resolve first.

Converged shape: the resolution is an awaited step before the first read, by docs/porting/promises.md (an async `initialize` is an awaited `static new`), so `host` and `port` read only `this._config` and the placeholder arms are deleted.

## Acceptance criteria

- `host` and `port` have no fallback to `name` or `Config.DEFAULT_PORT`; reading either gives the resolved server.
- `Distributed` and `HashRing` over sentinel nodes hash the resolved `id`, as `hash_ring.rb:29` does.
- A test in `sentinel.trails.test.ts` covers a `Distributed` over a sentinel config and fails on the current code.
