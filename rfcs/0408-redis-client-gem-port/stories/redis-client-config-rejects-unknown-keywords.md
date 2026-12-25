---
title: "redis-client: Config and SentinelConfig raise on an unknown keyword"
status: in-progress
updated: 2026-12-25
rfc: "0408-redis-client-gem-port"
cluster: null
packages: []
deps:
  - redis-client-sentinel-config
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11846
claim: "2026-12-25T02:45:37Z"
assignee: "redis-client-vendor-and-package-skeleton"
blocked-by: null
closed-reason: null
---

## Context

redis-client rejects an option it does not know. trails ignores it, so a misspelled option has no effect and no error.

- Ruby: `RedisClient.config(bogus: 1)` and `RedisClient.sentinel(name: "m", sentinels: [], bogus: 1)` both raise `ArgumentError: unknown keyword: :bogus` (run against gem 0.24.0). The keywords are those of `Config::Common#initialize` (`lib/redis_client/config.rb:21-41`) and `Config#initialize` (`config.rb:187-195`). `SentinelConfig#initialize` collects the rest in `**client_config` and hands them on, so `path:` is unknown there too.
- trails: `new Config({ bogus: 1 })` and `new SentinelConfig({ name: "m", sentinels: [], bogus: 1 })` in `packages/redis/lib/client.ts` both succeed. The constructors take `Record<string, unknown>`. `SentinelConfig` also accepts `path`, which its `path` getter then hides (trails#11741).

Converged shape: the ported `Config` and `SentinelConfig` in `packages/redis-client` declare the gem's keywords and raise for any other.

## Acceptance criteria

- [ ] An unknown option to `Config` or `SentinelConfig` raises `ArgumentError` with Ruby's message, naming the option.
- [ ] `path` given to `SentinelConfig` raises the same way.
- [ ] A test covers each and fails without the change.
