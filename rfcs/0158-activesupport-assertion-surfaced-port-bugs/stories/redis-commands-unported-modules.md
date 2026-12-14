---
title: "redis: port the unported command modules (bitmaps, geo, streams, json and others)"
status: claimed
updated: 2026-12-14
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: ["activesupport"]
deps:
  - redis-commands-small-modules
  - redis-commands-arrays-module
  - redis-commands-streams-module
  - redis-commands-json-module
  - redis-commands-vector-sets-module
  - redis-commands-search-module
deps-rfc: []
est-loc: null
priority: 160
pr: null
claim: "2026-12-14T15:56:05Z"
assignee: "redis-distributed-constructor-calls-add-node"
blocked-by: null
closed-reason: null
---

## Context

`@blazetrails/redis` (trails#11328) ports only the redis-rb v6.1.1 command modules that Rails and rack-attack use: connection, hashes, keys, lists, pubsub, scripting, server, sets, sorted sets, strings and transactions. `Redis::Commands` (`vendor/redis/v6.1.1/lib/redis/commands.rb:27-47`) also includes these, which are unported: `Arrays`, `Bitmaps`, `Bless`, `Cluster`, `Geo`, `HyperLogLog`, `Json`, `Search`, `Streams` and `VectorSets` (`lib/redis/commands/*.rb`, `commands/modules/*`). Their `Redis::Distributed` delegations (`lib/redis/distributed.rb`) are unported too.

## Acceptance criteria

- Each module is ported under `packages/redis/lib/commands/` at its Rails path and included in `Commands` in Rails' order.
- `Distributed` gains the matching delegations, in Ruby order.
- The gem tests for each module (`vendor/redis/v6.1.1/test/`) are ported under their Rails names.
