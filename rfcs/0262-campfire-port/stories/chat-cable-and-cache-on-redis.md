---
title: "Chat: Action Cable and the cache on Redis, as upstream"
status: ready
updated: 2026-12-28
rfc: "0262-campfire-port"
cluster: campfire-app
packages: [examples]
deps: [chat-redis-service-on-dokku, chat-bench-harness-runs-redis]
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Operator ruling, 2026-12-28: chat uses Redis for Action Cable and the cache, as upstream does. Jobs stay on Solid Queue.

Upstream uses `adapter: redis` with `REDIS_URL` and a `channel_prefix` per environment (`vendor/campfire/v1.5.13/config/cable.yml`), and `:redis_cache_store` in production and in development when caching is on (`config/environments/production.rb:72`, `development.rb:24`). Its `Procfile` runs `redis-server config/redis.conf`.

Chat uses `solid_cable` (`examples/chat/config/cable.ts`) and `:solid_cache_store` (`config/environments/{development,production}.ts`), each with its own SQLite database (`config/database.ts`, `db/cable_schema.ts`, `db/cache_schema.ts`) and engine import (`config/application.ts:14-15`). trails already has both Redis adapters: `packages/actioncable/lib/subscription-adapter/redis.ts` and `packages/activesupport/lib/cache/redis-cache-store.ts`.

## Acceptance criteria

- [ ] `config/cable.ts` matches upstream's `cable.yml` for development, performance and production: the Redis adapter, `REDIS_URL` with the same default, and the same prefixes under chat's name; `test` keeps the test adapter
- [ ] The cache store is `:redis_cache_store` wherever upstream's is; `test` and uncached development keep `:null_store`
- [ ] The Solid Cable and Solid Cache engine imports, package dependencies, databases and schema files are removed from chat, with the receipts that explained them; Solid Queue and its database stay
- [ ] `config/redis.conf` is ported, and `bin/dev` starts Redis with the web server and the worker
- [ ] The `playground` environment still uses the async cable adapter and the memory store; chat boots there, and the playground bundle gains no Redis client
- [ ] The two-session system tests (messages, presence, typing, remote disconnect) run against a real Redis in CI, and a missing Redis fails them instead of skipping
- [ ] A broadcast from a job in `worker` reaches a browser connected to `web`
- [ ] After the deploy, the live app passes the same check in two browsers, and users, messages and uploads are intact. Only then are the unused cable and cache database files removed from its storage, never the primary or queue ones
- [ ] `examples/chat/README.md` says Redis is required, and its load test, benchmark and Dokku sections are updated

## Notes

- `kredis` is not part of this: upstream v1.5.13 lists it and never calls it, and chat already does the same.
- A bug in either Redis adapter is filed against its package and fixed there.
