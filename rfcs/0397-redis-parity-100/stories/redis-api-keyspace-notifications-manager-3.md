---
title: "redis: add 16 missing API members in keyspace_notifications/manager.rb (part 3/3)"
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

- `keyspace_notifications/manager.rb → keyspace-notifications/manager.ts (part 3/3)`
  - psubscribe_quietly → psubscribeQuietly
  - track_pending_acks → trackPendingAcks
  - track_opening_acks → trackOpeningAcks
  - mark_probes → markProbes
  - issue_probes → issueProbes
  - write_to_session → writeToSession
  - rollback_registration → rollbackRegistration
  - revert_subscription → revertSubscription
  - fire_reconnect → fireReconnect
  - report_error → reportError
  - force_close_redis → forceCloseRedis
  - translate_error → translateError
  - handler → handler
  - handler= → setHandler
  - failed → failed
  - failed= → setFailed

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package redis --missing` no longer lists any of them.
