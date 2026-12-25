---
title: "redis-client: port SentinelConfig"
status: in-progress
updated: 2026-12-25
rfc: "0408-redis-client-gem-port"
cluster: redis-client-extras
packages: [redis-client]
deps: [redis-client-common-and-call]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11846
claim: "2026-12-25T02:45:37Z"
assignee: "redis-client-vendor-and-package-skeleton"
blocked-by: null
closed-reason: null
---

## Context

`sentinel_config.rb` (261 lines): resolving the master or a replica, refreshing the sentinel list, and retrying after a failover.

trails#11741 ports this class as `SentinelConfig` in `packages/redis/lib/client.ts`, over ioredis, because `test/sentinel/sentinel_test.rb` needs it. Start from that copy: move it to `packages/redis-client`, then delete it from `packages/redis`. It differs from the gem in three ways. It extends `Config` instead of including `Config::Common`. `config` is an awaited method. `host` and `port` report the master name and the default port until it resolves.

## Acceptance criteria

- [ ] The file is ported, including the default of 2 reconnect attempts and the sentinel credentials options.
- [ ] `pnpm parity:api --package redis-client --missing` lists none of these files' members.
- [ ] `RedisClient.sentinel(...)` returns a working config against a mock sentinel.
