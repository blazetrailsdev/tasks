---
title: "chat-live-app-check-on-redis"
status: in-progress
updated: 2026-12-29
rfc: "0262-campfire-port"
cluster: null
packages: []
deps:
  - chat-cable-and-cache-on-redis
deps-rfc: []
est-loc: null
priority: 1
pr: trails#12035
claim: "2026-12-29T19:15:35Z"
assignee: "chat-live-app-check-on-redis"
blocked-by: null
closed-reason: null
---

## Context

`chat-cable-and-cache-on-redis` (trails#12017) moves chat's Action Cable and cache from Solid Cable and Solid Cache to Redis, as upstream does (`vendor/campfire/v1.5.13/config/cable.yml`, `config/environments/production.rb:72`). Its last acceptance criterion can only be met after the merge and a deploy, so it is this story.

The Redis service is already linked to the live app (`chat-redis-service-on-dokku`), which sets `REDIS_URL`. The app no longer reads `storage/db/production_cable.sqlite3` or `storage/db/production_cache.sqlite3` (`examples/chat/config/database.ts` before trails#12017 named them), but the files stay in its storage.

`examples/chat/test/redis/web-and-worker.trails.test.ts` is the check to repeat by hand on the live app. It signs in as the `performance` environment's seeded users, so it cannot be pointed at production.

## Acceptance criteria

- [ ] The live app runs a build that contains trails#12017, and `/up` answers 200
- [ ] In two signed-in browsers on the live app: a message, typing, presence, an unread notice broadcast by a job in `worker`, and a remote disconnect all work
- [ ] A cache entry written by `web` is in the linked Redis
- [ ] Users, messages and uploads are intact: their counts match those taken before the deploy
- [ ] Only then, the unused cable and cache database files (with their `-wal` and `-shm` files) are removed from its storage. The primary and queue databases are never touched
- [ ] `REDIS_URL` is not printed in logs or in a PR, and `examples/chat/README.md` does not mention Dokku
