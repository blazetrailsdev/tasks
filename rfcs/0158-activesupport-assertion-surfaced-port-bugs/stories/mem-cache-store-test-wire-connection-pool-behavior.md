---
title: "MemCacheStore test does not wire ConnectionPoolBehavior (SlowDalliClient latency host)"
status: in-progress
updated: 2026-12-09
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11314
claim: "2026-12-09T23:20:48Z"
assignee: "evented-file-update-checker-paths-are-pathnames"
blocked-by: null
closed-reason: null
---

## Context

Surfaced by trails#10984, which ported `ActiveSupport::Cache::MemCacheStore` over memjs.

`MemCacheStoreTest` includes `ConnectionPoolBehavior`
(`vendor/rails/v8.0.5.2/activesupport/test/cache/stores/mem_cache_store_test.rb:95`), whose
host swaps `Dalli::Client` for `SlowDalliClient` in `emulating_latency` (`:425-433`, the class
at `:11-20`: `get` sleeps 3 seconds for a key matching `/latency/`).

`packages/activesupport/test/cache/stores/mem-cache-store.test.ts` still calls
`connectionPoolBehavior()` with no host, so "connection pool", "connection pool fetch" and
"no connection pool" are skipped for this store. The Redis file wires the same behavior
(`packages/activesupport/test/cache/stores/redis-cache-store.test.ts`, `ConnectionPoolBehaviorTest`),
which is the shape to follow: a host with `storeOptions` and an `emulatingLatency` that makes the
memjs `Client#get` slow for a latency key.

The file needs a memcached server; it is excluded unless `MEMCACHE_SERVERS` is set, and the
Redis CI job runs it against a `memcached:1.6` service.

## Acceptance criteria

- `connectionPoolBehavior` is called with a host in `mem-cache-store.test.ts`, and its three
  tests run and pass against a real memcached.
- `emulatingLatency` slows the memjs client the pool builds, as `SlowDalliClient#get` does.
