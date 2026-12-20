---
title: "redis: add 16 missing API members in keyspace_notifications/manager.rb (part 2/3)"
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

- `keyspace_notifications/manager.rb → keyspace-notifications/manager.ts (part 2/3)`
  - close → close
  - stop → stop
  - listening? → isListening
  - listener_thread? → isListenerThread
  - interruptible_backoff → interruptibleBackoff
  - restart_dead_listener → restartDeadListener
  - start_listener → startListener
  - run_listener → runListener
  - listen → listen
  - dispatch → dispatch
  - wait_for_confirmation → waitForConfirmation
  - reissue_unconfirmed → reissueUnconfirmed
  - confirmed_or_replaced? → isConfirmedOrReplaced
  - fresh_confirmation? → isFreshConfirmation
  - wait_for_removal → waitForRemoval
  - punsubscribe_quietly → punsubscribeQuietly

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package redis --missing` no longer lists any of them.
