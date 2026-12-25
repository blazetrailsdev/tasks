---
title: "redis-client: port the client, pub/sub, middleware, decorator, pool, hash-ring and circuit-breaker tests"
status: in-progress
updated: 2026-12-25
rfc: "0408-redis-client-gem-port"
cluster: redis-client-tests
packages: [redis-client]
deps: [redis-client-shared-client-tests]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11846
claim: "2026-12-25T02:45:37Z"
assignee: "redis-client-vendor-and-package-skeleton"
blocked-by: null
closed-reason: null
---

## Context

The tests each file adds beyond the shared module: `redis_client_test.rb` (20), `subscriptions_test.rb` (8), `middlewares_test.rb` (11), `decorator_test.rb` (2), `pooled_test.rb` (3), `hash_ring_test.rb` (4), `circuit_breaker_test.rb` (5), `ractor_test.rb` (2).

## Acceptance criteria

- [ ] The 53 tests outside `ractor_test.rb` are ported under their Ruby names; `pnpm parity:test --package redis-client --missing` no longer lists them.
- [ ] The 2 Ractor tests are `PERMANENT-SKIP` with a `docs/porting/runtime-facts.md` reason.
