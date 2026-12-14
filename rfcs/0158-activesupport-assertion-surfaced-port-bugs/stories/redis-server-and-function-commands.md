---
title: "redis-server-and-function-commands"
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

Left over from `redis-commands-unported-methods-in-ported-modules`, whose PR reached its size limit. Unported in `@blazetrails/redis`:

- `Redis::Commands::Server` (`vendor/redis/v6.1.1/lib/redis/commands/server.rb`): `bgrewriteaof`, `bgsave`, `config`, `monitor`, `waitaof`, `hotkeys_start`, `hotkeys_get`, `hotkeys_stop`, `hotkeys_reset`, `shutdown`, `slaveof`, `slowlog`, `sync`.
- `Redis::Commands::Scripting#function` (`commands/scripting.rb`), with `HashifyFunctionList`, `HashifyFunctionStats` and `HashifyHotkeys` (`commands.rb`).
- `Redis::Distributed` (`distributed.rb`): `bgsave` (`:83`), `hotkeys_*` (`:122-136`), `waitaof` (`:145`), `hstrlen` (`:1280`), `function` (`:1556-1579`).

`Server#monitor` sends MONITOR through `client.pubsub` and yields each `next_event`. `PubSub` in `packages/redis/lib/client.ts` only queues pub/sub messages, so it needs a MONITOR arm. ioredis enters that mode through its own `Redis#monitor()`, which duplicates the connection and emits parsed arguments rather than the raw line.

`PipelinedConnection` and `Redis` answer an undefined command through `Commands#method_missing`, so today `r.bgsave()` reaches the server untyped and `r.config("get", k)` answers a flat Array.

## Acceptance criteria

- Each method above is ported in its `packages/redis/lib/commands/*.ts` module at its Rails name, line for line, along with its `Distributed` method.
- `test/redis/remote_server_control_commands_test.rb`, `test/redis/persistence_control_commands_test.rb` and their `test/distributed/` counterparts are ported under their Rails names.
