---
title: "redis-client: port the errors, clock, Middlewares, CircuitBreaker and PIDCache"
status: in-progress
updated: 2026-12-25
rfc: "0408-redis-client-gem-port"
cluster: redis-client-core
packages: [redis-client]
deps: [redis-client-vendor-and-package-skeleton]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11846
claim: "2026-12-25T02:45:37Z"
assignee: "redis-client-vendor-and-package-skeleton"
blocked-by: null
closed-reason: null
---

## Context

The parts everything else needs first. From `lib/redis_client.rb`: the clock (`:49-60`), `HasConfig`, `Retriable`, `Final`, and the error hierarchy (`:99-239`). Then `middlewares.rb` (23 lines), `circuit_breaker.rb` (111) and `pid_cache.rb` (34). `Config` builds `CircuitBreaker` and the middleware stack (`config.rb:78-90`), the RESP3 codec raises `RedisClient::Error` subclasses, and `RedisClient` reads `PIDCache.pid` (`redis_client.rb:81`).

## Acceptance criteria

- [ ] The listed members are ported, with the same error classes and messages, including the `(redis://host:port)` suffix from `HasConfig#message`.
- [ ] Node has no `Process.fork`, so `PIDCache` takes the branch Ruby takes on a platform without it.
- [ ] Focused tests cover the breaker's open, half-open and closed states with a stubbed clock. The gem's own `circuit_breaker_test.rb` needs a server and is ported in `redis-client-client-pubsub-and-extras-tests`.
- [ ] `pnpm parity:api --package redis-client --missing` lists none of these files' members.
