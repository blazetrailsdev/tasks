---
title: "redis: port the remaining methods of the ported command modules"
status: in-progress
updated: 2026-12-14
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: ["activesupport"]
deps: []
deps-rfc: []
est-loc: null
priority: 150
pr: trails#11433
claim: "2026-12-14T15:56:05Z"
assignee: "redis-distributed-constructor-calls-add-node"
blocked-by: null
closed-reason: null
---

## Context

`@blazetrails/redis` (trails#11328) ports the redis-rb v6.1.1 command modules that Rails and rack-attack call. Within those modules, it leaves these methods unported:

- `Redis::Commands::Hashes`: `hsetex`, `hexpireat`, `hpexpireat`, `hexpiretime`, `hpexpiretime` (`vendor/redis/v6.1.1/lib/redis/commands/hashes.rb`)
- `Redis::Commands::Lists`: `lmovem`, `blmovem` (`commands/lists.rb`)
- `Redis::Commands::SortedSets`: `zmpop`, `bzmpop`, `zmove`, `bzmove`, `zmovemember`, `zrandmember`, `zrangestore`, `zintercard`, `zscan_each` (`commands/sorted_sets.rb`)
- `Redis::Commands::Sets`: `sdiffcard`, `sunioncard`, `saddex`, `sexpire`, `spexpire`, `sexpireat`, `spexpireat`, `sttl`, `spttl`, `sexpiretime`, `spexpiretime`, `spersist` (`commands/sets.rb`)
- `Redis::Commands::Scripting`: `function` (`commands/scripting.rb`)
- `Redis::Commands::Server`: `bgsave`, `bgrewriteaof`, `config`, `monitor`, `waitaof`, `shutdown`, `slaveof`, `slowlog`, `sync` (`commands/server.rb`)
- `Redis::Commands#method_missing` (`commands.rb:418`), so `r.unknown_command` is spelled `r.call("unknown_command")` in `packages/redis/test/redis/error-replies.test.ts`.

The matching `Redis::Distributed` delegations (`lib/redis/distributed.rb`) are unported too.

## Acceptance criteria

- Each method above is ported in its `packages/redis/lib/commands/*.ts` module at its Rails name, line for line, along with its `Distributed` delegation.
- `Commands#method_missing` is ported per root CLAUDE.md § "Ruby protocol methods with a different JS mechanism", and `error-replies.test.ts` calls `r.unknownCommand()` as Rails does.
