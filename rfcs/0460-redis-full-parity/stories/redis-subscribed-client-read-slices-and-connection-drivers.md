---
title: "redis: port SubscribedClient's sliced reads and Redis::Connection.drivers"
status: done
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-commands
packages: ["redis"]
deps: []
deps-rfc: []
est-loc: 220
priority: null
pr: trails#11943
claim: "2026-12-27T17:01:00Z"
assignee: "redis-hash-member-order-and-redundant-casts"
blocked-by: null
closed-reason: null
---

## Context

The 4 API members that belong to no command module:

- `Redis::Connection.drivers` (`vendor/redis/v6.1.1/lib/redis.rb:28-36`), which answers `[RedisClient.default_driver]`. This `Redis::Connection` is not `Redis::Commands::Connection`.
- `SubscribedClient#guarded_read`, `#data_ready?` and `#writer_priority_wait` (`vendor/redis/v6.1.1/lib/redis/subscribe.rb:137-178`). Ruby reads in slices of `READ_SLICE` under `@write_monitor`, and `call_v` and `close` take the same monitor and count themselves in `@pending_writes`. `packages/redis/lib/subscribe.ts` has none of it: `nextEvent` awaits `this._client.nextEvent(timeout)` directly.

## Acceptance criteria

- [ ] `drivers`, `guardedRead`, `isDataReady` and `writerPriorityWait` are ported at their Ruby names, and `callV`, `close` and `nextEvent` take the monitor and pending-write count as `subscribe.rb` does.
- [ ] With `timeout` greater than 0, `nextEvent` keeps the caller's overall deadline across slices.
- [ ] A `.trails.test.ts` case shows that `unsubscribe` and `close` called during a blocking subscribe take effect within one slice, and that a message arriving in two parts is read whole.
- [ ] If a member turns out to have no meaning without threads, it is receipted `PERMANENT` with the section of `docs/porting/runtime-facts.md` that says so, not dropped.

## Notes

`Monitor` (`packages/ruby-compat/lib/monitor.ts`) already awaits an async block, and `redis.ts` uses it. `data_ready?` reads `BufferedIO`'s private offset and buffer; `packages/redis-client/lib/ruby-connection/buffered-io.ts` has both.
