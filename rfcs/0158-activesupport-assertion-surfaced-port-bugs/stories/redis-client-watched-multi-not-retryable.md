---
title: "redis: run Client#multi's watched arm without reconnecting, and unwatch on early return"
status: in-progress
updated: 2026-12-14
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: ["activesupport"]
deps: []
deps-rfc: []
est-loc: 60
priority: 120
pr: trails#11433
claim: "2026-12-14T15:56:05Z"
assignee: "redis-distributed-constructor-calls-add-node"
blocked-by: null
closed-reason: null
---

## Context

`Client#multi` with `watch:` in `packages/redis/lib/client.ts` (the `multi` method, about lines 502-529 at trails#11328) differs from redis-client 0.24.0 `RedisClient#multi` (`redis_client.rb:453-472`, gem not vendored). There, the whole watched arm runs under `ensure_connected(retryable: false)`. In the port:

- `ensureConnected` reconnects when the socket's status is `end`, even with `retryable` false. So a socket dropped during the block runs MULTI/EXEC on a new connection without the WATCH.
- The empty-transaction early return, and a block that raises, leave the keys watched. redis-client sends MULTI/EXEC or UNWATCH in those cases.

No ported caller passes `watch:` today: `Redis#multi` does not.

## Acceptance criteria

- The watched arm runs WATCH, the block, and MULTI/EXEC on one connection with no reconnect. A connection lost in between raises `ConnectionError`.
- The empty-transaction and raising-block arms leave no keys watched, as in `redis_client.rb:453-472`.
- Fake-server tests in `packages/redis/test/redis/fake-server.trails.test.ts` cover each arm.
