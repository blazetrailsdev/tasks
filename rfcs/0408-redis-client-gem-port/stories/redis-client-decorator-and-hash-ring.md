---
title: "redis-client: port Decorator and HashRing"
status: in-progress
updated: 2026-12-25
rfc: "0408-redis-client-gem-port"
cluster: redis-client-extras
packages: [redis-client]
deps: [redis-client-pipelined-multi-and-pubsub]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11846
claim: "2026-12-25T02:45:37Z"
assignee: "redis-client-vendor-and-package-skeleton"
blocked-by: null
closed-reason: null
---

## Context

`decorator.rb` (84 lines) and `hash_ring.rb` (87), with `RedisClient.ring` (`redis_client.rb:250-254`). Sidekiq's `CompatClient` is built with `RedisClient::Decorator.create`, so `Decorator` is a hard Sidekiq dependency.

## Acceptance criteria

- [ ] Both files are ported and `RedisClient.ring` works.
- [ ] `pnpm parity:api --package redis-client --missing` lists none of these files' members.
- [ ] A test builds a decorator with a mixin module, as Sidekiq's `CompatMethods` does, and calls through it on a client and inside a pipeline.
