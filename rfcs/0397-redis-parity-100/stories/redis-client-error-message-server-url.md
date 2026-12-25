---
title: "redis-client-error-message-server-url"
status: in-progress
updated: 2026-12-25
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps: [port-redis-client-and-rebase-redis-on-it]
deps-rfc: []
est-loc: null
priority: null
pr: trails#11846
claim: "2026-12-25T05:20:21Z"
assignee: "redis-client-vendor-and-package-skeleton"
blocked-by: null
closed-reason: null
---

## Context

Every `RedisClient::Error` that carries a config answers `"#{message} (#{config.server_url})"` (redis-client gem 0.24.0 `lib/redis_client.rb:86-99` `HasConfig#message`), and `Redis::Client.translate_error!` keeps that text (`vendor/redis/v6.1.1/lib/redis/client.rb` `translate_error!`). `lib/redis_client/connection_mixin.rb:26-63` sets the config on every error reply, and `ruby_connection.rb:99-103` on protocol and connection errors.

In `packages/redis/lib/client.ts`, trails#11711 added the suffix to `ProtocolError` and `UnsupportedServer` only. `_redisClientError` still builds the reply (`CommandError` and its subclasses), `ReadTimeoutError` and `ConnectionError` messages without it, and `Client#connect` does the same for `CannotConnectError`.

## Acceptance criteria

- [ ] An error reply, a read timeout, a lost connection and a failed connect each raise with the server URL suffix Ruby adds, from a single command, a pipeline and a transaction, including the errors `pipelined(exception: false)` returns in place.
- [ ] An unresolved sentinel config adds no suffix, as `config.resolved?` decides.
- [ ] A test covers each and fails without the change.
