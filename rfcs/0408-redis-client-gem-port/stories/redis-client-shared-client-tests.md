---
title: "redis-client: port the shared client tests"
status: in-progress
updated: 2026-12-25
rfc: "0408-redis-client-gem-port"
cluster: redis-client-tests
packages: [redis-client]
deps:
  [redis-client-test-servers-and-ci-lane, redis-client-decorator-and-hash-ring, redis-client-pooled]
deps-rfc: []
est-loc: 700
priority: null
pr: trails#11846
claim: "2026-12-25T02:45:37Z"
assignee: "redis-client-vendor-and-package-skeleton"
blocked-by: null
closed-reason: null
---

## Context

`test/shared/redis_client_tests.rb` has 61 tests and is included by `redis_client_test.rb`, `pooled_test.rb` and `decorator_test.rb`.

## Acceptance criteria

- [ ] The 61 shared tests are ported under their Ruby names; `pnpm parity:test --package redis-client --missing` no longer lists them. They run for the plain, pooled and decorated clients.
