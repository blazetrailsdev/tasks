---
title: "redis-multi-element-move-commands"
status: draft
updated: 2026-12-14
rfc: "0373-redis"
cluster: null
packages: ["redis"]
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

Left over from `redis-commands-unported-methods-in-ported-modules`, whose PR reached its size limit. `lmovem` and `blmovem` landed in trails#11711, and `bzmove` in trails#11785. `@blazetrails/redis` still does not port:

- `Redis::Commands::SortedSets` (`vendor/redis/v6.1.1/lib/redis/commands/sorted_sets.rb`): `zmove` (`:259`) and `zmovemember` (`:324`).
- `Redis::Distributed` (`distributed.rb`): `zmove` (`:1022`) and `zmovemember` (`:1037`), each through `ensure_same_node`.

The ported sibling is `bzmove` in `packages/redis/lib/commands/sorted-sets.ts` and `packages/redis/lib/distributed.ts`. Size: about 70 LOC.

## Acceptance criteria

- Each method above is ported at its Rails name, line for line, with its `Distributed` delegation in Ruby order.
- `packages/redis/test/redis/commands.trails.test.ts` covers the command each sends and the `ArgumentError`s.
