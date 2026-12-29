---
title: "Chat: Action Cable and the cache on Redis, as upstream"
status: in-progress
updated: 2026-12-29
rfc: "0262-campfire-port"
cluster: campfire-app
packages: [examples]
deps: [chat-redis-service-on-dokku, chat-bench-harness-runs-redis]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#12017
claim: "2026-12-29T13:15:31Z"
assignee: "chat-cable-and-cache-on-redis"
blocked-by: null
closed-reason: null
---

## Context

Operator ruling, 2026-12-28: chat uses Redis for Action Cable and the cache, as upstream does. Jobs stay on Solid Queue.

Upstream uses `adapter: redis` with `REDIS_URL` and a `channel_prefix` per environment (`vendor/campfire/v1.5.13/config/cable.yml`), and `:redis_cache_store` in production and in development when caching is on (`config/environments/production.rb:72`, `development.rb:24`). Its `Procfile` runs `redis-server config/redis.conf`.

Chat uses `solid_cable` (`examples/chat/config/cable.ts`) and `:solid_cache_store` (`config/environments/{development,production}.ts`), each with its own SQLite database (`config/database.ts`, `db/cable_schema.ts`, `db/cache_schema.ts`) and engine import (`config/application.ts:14-15`); `config/cache.ts` is Solid Cache's own config file. trails already has both Redis adapters: `packages/actioncable/lib/subscription-adapter/redis.ts` and `packages/activesupport/lib/cache/redis-cache-store.ts`.

Upstream's `test` environment uses the test adapter, and chat's system tests run in `test` (`examples/chat/test/test-helper.ts:3`, `test/global-setup.ts`), so they never open a Redis connection. They stay that way, as upstream. Redis gets a check of its own, booted in `performance`.

## Acceptance criteria

- [ ] `config/cable.ts` matches upstream's `cable.yml` for development, performance and production: the Redis adapter, `REDIS_URL` with the same default, and the same prefixes under chat's name; `test` keeps the test adapter
- [ ] The cache store is `:redis_cache_store` wherever upstream's is; `test` and uncached development keep `:null_store`
- [ ] The Solid Cable and Solid Cache engine imports, package dependencies, databases, schema files and `config/cache.ts` are removed from chat, with the receipts that explained them; Solid Queue and its database stay
- [ ] `config/redis.conf` is ported, and `bin/dev` starts Redis with the web server and the worker
- [ ] The `playground` environment still uses the async cable adapter and the memory store; chat boots there, and the playground bundle gains no Redis client
- [ ] The system tests are unchanged and stay on the test adapter, as upstream
- [ ] A new trails-only check starts `bin/trails server` and `bin/jobs` as separate processes in `performance` against a real Redis. With two signed-in browsers it covers a message, presence, typing and a remote disconnect, and that a cache entry written by `web` is stored in Redis
- [ ] The check runs in the `chat-system-tests` CI job, which has Playwright and gains the Redis service `chat-tests` already has. With Redis unreachable the check fails; it never skips in CI
- [ ] In the same check, a broadcast from a job in `worker` reaches a browser connected to `web`
- [ ] After the deploy, the live app passes the same check in two browsers, and users, messages and uploads are intact. Only then are the unused cable and cache database files removed from its storage, never the primary or queue ones
- [ ] `examples/chat/README.md` says Redis is required, and its load test and benchmark sections are updated. It does not mention Dokku (operator, 2026-12-28)

## Notes

- `kredis` is not part of this: upstream v1.5.13 lists it and never calls it, and chat already does the same.
- A bug in either Redis adapter is filed against its package and fixed there.
- `:redis_cache_store` needs `import "@blazetrails/activesupport/cache/redis-cache-store"` in the environment file, as in `examples/electron-writebook/config/environments/production.ts:4`. Without it `retrieveStoreClass` (`packages/activesupport/lib/cache.ts`) raises. A cable pass of the bench ran on Redis with it (trails#12008).
- `scripts/bench/chat/run.sh` reads the adapter from `config/cable.ts` and the store from `config/environments/{performance,production}.ts`, and uses `config/redis.conf` once chat has one. The first release after the switch is reported and not gated, because the two sides' backends differ.
