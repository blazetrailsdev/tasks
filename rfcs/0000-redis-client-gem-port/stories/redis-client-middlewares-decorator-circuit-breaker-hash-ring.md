---
title: "redis-client: port Middlewares, Decorator, CircuitBreaker and HashRing"
status: draft
updated: 2026-12-22
rfc: "0000-redis-client-gem-port"
cluster: redis-client-extras
packages: [redis-client]
deps: [redis-client-pipelined-multi-and-pubsub]
deps-rfc: []
est-loc: 550
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`middlewares.rb` (23 lines), `decorator.rb` (84), `circuit_breaker.rb` (111) and `hash_ring.rb` (87). Sidekiq's `CompatClient` is built with `RedisClient::Decorator.create` (sidekiq `lib/sidekiq/redis_client_adapter.rb`), so `Decorator` is a hard Sidekiq dependency.

## Acceptance criteria

- [ ] The four files are ported.
- [ ] `pnpm parity:api --package redis-client --missing` lists none of these files' members.
- [ ] The 5 tests of `circuit_breaker_test.rb` are ported under their Ruby names; `pnpm parity:test --package redis-client --missing` no longer lists them.
- [ ] A test builds a decorator with a mixin module, as Sidekiq's `CompatMethods` does, and calls through it on a client and inside a pipeline.
