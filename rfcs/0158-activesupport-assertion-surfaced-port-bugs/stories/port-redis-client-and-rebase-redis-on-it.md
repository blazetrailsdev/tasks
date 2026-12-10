---
title: "Port redis-client and rebase @blazetrails/redis on it"
status: blocked
updated: 2026-12-10
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: ["activesupport"]
deps: []
deps-rfc: []
est-loc: null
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

Only do this if Sidekiq (the other redis-client consumer) is approved; until
then this story stays parked.

## Acceptance criteria

- `redis-client` is vendored and ported as `@blazetrails/redis-client`
  (RESP3 parser, `RedisClient::Config`, `RubyConnection`, error hierarchy).
- `Redis::Client` extends the ported `RedisClient`, and every
  `CONVERGEABLE port-redis-client-and-rebase-redis-on-it` receipt in
  `packages/redis` is removed.
- ioredis is no longer a dependency of `@blazetrails/redis`.
