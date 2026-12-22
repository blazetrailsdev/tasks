---
title: "redis-client: port the connection tests"
status: draft
updated: 2026-12-22
rfc: "0000-redis-client-gem-port"
cluster: redis-client-tests
packages: [redis-client]
deps: [redis-client-test-servers-and-ci-lane, redis-client-pipelined-multi-and-pubsub]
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

`test/redis_client/connection_test.rb` (771 lines, 54 tests): timeouts, reconnection, network errors through toxiproxy, TLS and Unix sockets.

## Acceptance criteria

- [ ] The 54 tests are ported under their Ruby names; `pnpm parity:test --package redis-client --missing` no longer lists them.
- [ ] Timeout tests pass three runs in a row in CI without raising the Ruby timeouts.
