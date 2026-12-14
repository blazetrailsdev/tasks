---
title: "redis-commands-small-modules"
status: draft
updated: 2026-12-14
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Redis::Commands` (`vendor/redis/v6.1.1/lib/redis/commands.rb:27-47`) includes `Bitmaps`, `Bless`, `Cluster`, `Geo` and `HyperLogLog`, which `@blazetrails/redis` does not port. Split out of `redis-commands-unported-modules`, which is several PRs of work.

- Ruby: `vendor/redis/v6.1.1/lib/redis/commands/{bitmaps,bless,cluster,geo,hyper_log_log}.rb`; `HashifyCluster*` in `commands.rb`.
- `Distributed`: `setbit` to `bitrangeintarray` (`distributed.rb:543-578`), `geoadd` to `geosearchstore` (`:1377-1419`), `bless_*` (`:1742-1769`), `pfadd` / `pfcount` / `pfmerge` (`:1772-1789`).
- Tests: `test/redis/bitpos_test.rb`, `test/{redis,distributed}/commands_on_{bless,geo,hyper_log_log}_test.rb`, `test/lint/{bless,hyper_log_log}.rb`.

The ported siblings show the shape: an object of `this: CommandHost` functions in `packages/redis/lib/commands/*.ts`, included in `packages/redis/lib/commands.ts`, with reply lambdas read off `TopLevel.Redis!.Commands`. ioredis answers a RESP3 map as a flat Array.

## Acceptance criteria

- Each method is ported at its Rails name and path, line for line, with the reply lambdas of `commands.rb` it uses, and the module is included in `Commands` in Rails' order.
- `Redis::Distributed` (`packages/redis/lib/distributed.ts`) gains the matching delegations, in Ruby order.
- The gem tests are ported under their Rails names.
