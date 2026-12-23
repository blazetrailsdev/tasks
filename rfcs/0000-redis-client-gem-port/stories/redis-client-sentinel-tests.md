---
title: "redis-client: port the sentinel tests"
status: draft
updated: 2026-12-22
rfc: "0000-redis-client-gem-port"
cluster: redis-client-tests
packages: [redis-client]
deps: [redis-client-test-servers-and-ci-lane, redis-client-sentinel-config]
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`test/sentinel/sentinel_test.rb` (449 lines, 26 tests), against three real sentinels and two replicas.

## Acceptance criteria

- [ ] The 26 tests are ported under their Ruby names; `pnpm parity:test --package redis-client --missing` no longer lists them.
