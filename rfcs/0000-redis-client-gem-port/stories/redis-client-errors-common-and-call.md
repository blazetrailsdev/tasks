---
title: "redis-client: port RedisClient's errors, Common and the call methods"
status: draft
updated: 2026-12-22
rfc: "0000-redis-client-gem-port"
cluster: redis-client-core
packages: [redis-client]
deps: [redis-client-config-url-config-and-command-builder]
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

The first half of `lib/redis_client.rb`: the driver registry and clock (`:17-60`), `Common` (`:63-97`), `HasConfig`, `Retriable`, `Final` and the error hierarchy (`:99-239`), the constructors (`:241-269`), `call` / `call_v` / `call_once` / `blocking_call` (`:367-465`), `scan` and its variants (`:467-501`), and `ensure_connected` through `connect` (`:775-945`).

## Acceptance criteria

- [ ] The listed members are ported in Ruby's order, with the same error classes and messages, including the `(redis://host:port)` suffix from `HasConfig#message`.
- [ ] `RedisClient` can be subclassed the way `Redis::Client < ::RedisClient` needs (redis-rb `lib/redis/client.rb:4`).
- [ ] Reconnection, `retriable?` and `with(deadline:)` behave as Ruby's do.

## Notes

The I/O methods are async. `ruby_connection.rb` is a separate story, so this one is tested with a stub driver.
