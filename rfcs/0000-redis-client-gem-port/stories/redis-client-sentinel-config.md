---
title: "redis-client: port SentinelConfig"
status: draft
updated: 2026-12-22
rfc: "0000-redis-client-gem-port"
cluster: redis-client-extras
packages: [redis-client]
deps: [redis-client-errors-common-and-call]
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`sentinel_config.rb` (261 lines): resolving the master or a replica, refreshing the sentinel list, and retrying after a failover.

## Acceptance criteria

- [ ] The file is ported, including the default of 2 reconnect attempts and the sentinel credentials options.
- [ ] `pnpm parity:api --package redis-client --missing` lists none of these files' members.
- [ ] `RedisClient.sentinel(...)` returns a working config against a mock sentinel.
