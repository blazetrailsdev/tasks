---
title: "redis-client: port the sentinel tests"
status: in-progress
updated: 2026-12-25
rfc: "0408-redis-client-gem-port"
cluster: redis-client-tests
packages: [redis-client]
deps: [redis-client-test-servers-and-ci-lane, redis-client-sentinel-config]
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

`test/sentinel/sentinel_test.rb` (449 lines, 26 tests), against three real sentinels and two replicas.

## Acceptance criteria

- [ ] The 26 tests are ported under their Ruby names; `pnpm parity:test --package redis-client --missing` no longer lists them.
