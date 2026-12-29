---
title: "Chat: a Redis service for the live Dokku app"
status: claimed
updated: 2026-12-29
rfc: "0262-campfire-port"
cluster: campfire-app
packages: [examples]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: "2026-12-29T01:16:12Z"
assignee: "chat-bench-harness-runs-redis"
blocked-by: null
closed-reason: null
---

## Context

Operator ruling, 2026-12-28: chat uses Redis for Action Cable and the cache, as upstream does. Jobs stay on Solid Queue.

The Dokku app `chat` is live at `chat.deanoftech.com` with a `web` and a `worker` process. The host has the MySQL plugin but no Redis plugin. Upstream reads `REDIS_URL` (`vendor/campfire/v1.5.13/config/cable.yml:3`). The service has to exist before `chat-cable-and-cache-on-redis` is deployed, or the live app loses its cable.

## Acceptance criteria

- [ ] The official `dokku-redis` plugin is installed, and a service `chat-redis` is created and linked to `chat`, which sets `REDIS_URL`
- [ ] Both the `web` and `worker` containers can reach the service; it is not exposed outside the host
- [ ] The app still serves `/up` and a message still reaches a second session after the link restarts it (it is still on Solid Cable at this point)
- [ ] `examples/chat/README.md` gains a Dokku section (it has none today): how the app is deployed, its `web` and `worker` processes, its storage mount and config variable names, and the commands that create and link `chat-redis`. It holds no secret values, and `REDIS_URL` is not printed in logs or the PR

## Notes

Installing a plugin needs root on the host: ask the operator to run that one command.
