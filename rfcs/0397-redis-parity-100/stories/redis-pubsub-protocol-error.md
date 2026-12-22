---
title: "redis-pubsub-protocol-error"
status: in-progress
updated: 2026-12-22
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11711
claim: "2026-12-22T16:55:13Z"
assignee: "redis-pubsub-protocol-error"
blocked-by: null
closed-reason: null
---

## Context

`PubSub#callV` in `packages/redis/lib/client.ts` calls `_redisClientError(error, command)` without a config and queues every error that is not a `RedisClientConnectionError` as if it were an error reply. An unknown reply byte after a subscribe is therefore delivered as an event, with no server URL in its message.

redis-client (gem 0.24.0) treats it as a connection-level failure: `RubyConnection#read` raises `ProtocolError.with_config(error.message, config)` (`lib/redis_client/ruby_connection.rb:93-104`) out of `PubSub#next_event` (`lib/redis_client.rb:509-517`). From the review of trails#11711.

## Acceptance criteria

- [ ] A protocol error on a subscribed connection raises `Redis::ProtocolError` out of `subscribe`, with the `(redis://host:port)` suffix.
- [ ] An error reply to `SUBSCRIBE` still raises `Redis::CommandError` as today.
- [ ] A test covers it and fails without the change.
