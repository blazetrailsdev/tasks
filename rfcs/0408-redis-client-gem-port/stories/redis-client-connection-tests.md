---
title: "redis-client: port the connection tests"
status: in-progress
updated: 2026-12-25
rfc: "0408-redis-client-gem-port"
cluster: redis-client-tests
packages: [redis-client]
deps: [redis-client-test-servers-and-ci-lane, redis-client-pipelined-multi-and-pubsub]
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

`test/redis_client/connection_test.rb` (771 lines, 54 tests): timeouts, reconnection, network errors through toxiproxy, TLS and Unix sockets.

## Acceptance criteria

- [ ] The 54 tests are ported under their Ruby names; `pnpm parity:test --package redis-client --missing` no longer lists them.
- [ ] Timeout tests pass three runs in a row in CI without raising the Ruby timeouts.
