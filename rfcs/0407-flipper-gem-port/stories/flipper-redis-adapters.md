---
title: "flipper: port the Redis and RedisCache adapters"
status: in-progress
updated: 2027-01-01
rfc: "0407-flipper-gem-port"
cluster: flipper-adapters
packages: ["flipper"]
deps: ["flipper-cache-adapters", "flipper-memory-adapter-specs"]
deps-rfc: []
est-loc: 510
priority: null
pr: trails#12157
claim: "2027-01-01T10:21:38Z"
assignee: "flipper-pstore-adapter"
blocked-by: null
closed-reason: null
---

## Context

Uses only the public command API of `@blazetrails/redis` (6.1.1), so rebasing
that package on redis-client does not affect it. `Redis#initialize` borrows a
connection only to ask for `sadd_returns_boolean`, which redis 5 removed.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/adapters/redis.rb` (259 lines)
- `lib/flipper/adapters/redis_cache.rb` (58 lines)
- `lib/flipper/adapters/redis_shared/methods.rb` (64 lines)
- `lib/flipper-redis.rb` (1 lines)
- `spec/flipper/adapters/redis_spec.rb` (110 lines, 154 examples)
- `spec/flipper/adapters/redis_cache_spec.rb` (189 lines, 90 examples)
- `test/adapters/redis_test.rb` (14 lines)
- `test/adapters/redis_cache_test.rb` (19 lines)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] `Redis`'s constructor stays synchronous: the `sadd_returns_boolean`
      answer is read from the client class without borrowing a connection.
- [ ] A `ConnectionPool` client works.
- [ ] `packages/flipper/CLAUDE.md` says that `RedisCache` stores Marshal data,
      so a Ruby app and a trails app must not share a cache prefix.
