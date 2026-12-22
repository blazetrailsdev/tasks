---
title: "redis-client: port the shared client tests"
status: draft
updated: 2026-12-22
rfc: "0000-redis-client-gem-port"
cluster: redis-client-tests
packages: [redis-client]
deps:
  [
    redis-client-test-servers-and-ci-lane,
    redis-client-middlewares-decorator-circuit-breaker-hash-ring,
    redis-client-pooled-and-pid-cache,
  ]
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`test/shared/redis_client_tests.rb` has 61 tests and is included by `redis_client_test.rb`, `pooled_test.rb` and `decorator_test.rb`.

## Acceptance criteria

- [ ] The 61 shared tests are ported under their Ruby names; `pnpm parity:test --package redis-client --missing` no longer lists them. They run for the plain, pooled and decorated clients.
