---
title: "redis: add 16 missing API members in keyspace_notifications/manager.rb (part 1/3)"
status: blocked
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-api
packages:
  - "redis"
deps:
  - redis-api-missing-keyspace-notifications-parser-and-more
deps-rfc: []
est-loc: 320
priority: null
pr: null
claim: "2026-12-20T11:20:51Z"
assignee: "redis-api-keyspace-notifications-manager"
blocked-by: "waits on redis-api-missing-keyspace-notifications-parser-and-more: Manager#dispatch calls KeyspaceNotifications::Parser.parse and raises ParseError (vendor/redis/v6.1.1/lib/redis/keyspace_notifications/manager.rb:805-826), neither ported in packages/redis/lib/keyspace-notifications/"
closed-reason: null
---

## Context

`pnpm parity:api --package redis --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `keyspace_notifications/manager.rb → keyspace-notifications/manager.ts (part 1/3)`
  - initialize → constructor
  - subscribe → subscribe
  - unsubscribe → unsubscribe
  - subscribe_keyspace → subscribeKeyspace
  - subscribe_keyevent → subscribeKeyevent
  - subscribe_subkeyspace → subscribeSubkeyspace
  - subscribe_subkeyevent → subscribeSubkeyevent
  - subscribe_subkeyspaceitem → subscribeSubkeyspaceitem
  - subscribe_subkeyspaceevent → subscribeSubkeyspaceevent
  - on_notification → onNotification
  - on_error → onError
  - on_reconnect → onReconnect
  - patterns → patterns
  - registered_patterns → registeredPatterns
  - subscribed? → isSubscribed
  - closed? → isClosed

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package redis --missing` no longer lists any of them.
