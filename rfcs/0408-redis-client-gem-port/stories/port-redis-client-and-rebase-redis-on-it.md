---
title: "Rebase @blazetrails/redis on the ported redis-client and drop ioredis"
status: blocked
updated: 2026-12-10
rfc: "0408-redis-client-gem-port"
cluster: redis-rebase
packages: [redis, redis-client, browser-runtime]
deps:
  [
    redis-client-ruby-connection,
    redis-client-pipelined-multi-and-pubsub,
    redis-client-sentinel-config,
  ]
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: "operator decision: port redis-client only if Sidekiq is approved (2026-12-10)"
closed-reason: null
---

## Context

`@blazetrails/redis` ports redis-rb v6.1.1 (`vendor/redis/v6.1.1/lib/redis/`)
but, by operator ruling on 2026-12-10, not the `redis-client` gem it is built
on. Every site where redis-rb calls into `RedisClient` instead calls npm
`ioredis`, and carries a `CONVERGEABLE port-redis-client-and-rebase-redis-on-it`
receipt:

- `Redis::Client < ::RedisClient` (`lib/redis/client.rb:4`) is
  `packages/redis/lib/client.ts`, a class wrapping an ioredis connection
  rather than a subclass: `call_v`, `blocking_call_v`, `pipelined`, `multi`,
  `config`, `close`, `connected?`, `disable_reconnection`, `pubsub`,
  `next_event`.
- `ERROR_MAPPING` (`client.rb:5-17`) is keyed on ioredis error shapes
  (`ReplyError` prefixes, connection-closed / timeout errors) instead of
  `RedisClient::*Error` classes.
- `SubscribedClient#next_event` / `guarded_read`
  (`lib/redis/subscribe.rb:119-166`) read ioredis' pub/sub events from a
  queue rather than a socket.

The operator approved the redis-client port on 2026-12-22, together with the
Sidekiq port. The other stories of this RFC port the gem itself; this one keeps
its id because 44 receipts in `packages/redis` and two RFC 0397 stories name it.

## Acceptance criteria

- [ ] `Redis::Client` extends the ported `RedisClient`, as `lib/redis/client.rb:4` does, and `ERROR_MAPPING` is keyed on `RedisClient::*Error` classes.
- [ ] `SubscribedClient` reads through `RedisClient::PubSub#next_event`.
- [ ] Every `CONVERGEABLE port-redis-client-and-rebase-redis-on-it` receipt in `packages/redis` is gone.
- [ ] ioredis is not a dependency of `@blazetrails/redis`, and `packages/browser-runtime/vite.ts` no longer names it.
- [ ] The existing suites of redis, actioncable's Redis adapter, `RedisCacheStore` and rack-attack pass with no new skips.
- [ ] A benchmark of `GET`, a 1,000-command pipeline and a 1 MB reply, before and after, is in the PR. A slowdown over 20% has a filed story.
- [ ] The RFC 0397 stories listed in this RFC's README under "Stories this replaces" are re-checked, then closed or rewritten. They depend on this story, so they become claimable when it is done.
