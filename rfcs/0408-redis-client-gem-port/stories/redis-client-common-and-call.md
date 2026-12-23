---
title: "redis-client: port Common, the constructors and the call methods"
status: ready
updated: 2026-12-23
rfc: "0408-redis-client-gem-port"
cluster: redis-client-core
packages: [redis-client]
deps: [redis-client-config-url-config-and-command-builder]
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

From `lib/redis_client.rb`: the driver registry (`:17-47`), `Common` (`:63-97`), the constructors (`:241-277`), `call` / `call_v` / `call_once` / `blocking_call` (`:367-465`), `scan` and its variants (`:467-501`), and `ensure_connected` through `connect` (`:775-945`).

## Acceptance criteria

- [ ] The listed members are ported in Ruby's order.
- [ ] `RedisClient` can be subclassed the way `Redis::Client < ::RedisClient` needs (redis-rb `lib/redis/client.rb:4`).
- [ ] Reconnection, `retriable?` and `with(deadline:)` behave as Ruby's do.

## Notes

The I/O methods are async. `ruby_connection.rb` is a separate story, so this one is tested with a stub driver. `sentinel`, `ring` and `Config#new_pool` name classes that later stories add; those stories wire them up.
