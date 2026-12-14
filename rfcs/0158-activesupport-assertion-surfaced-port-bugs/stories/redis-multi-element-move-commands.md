---
title: "redis-multi-element-move-commands"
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

Left over from `redis-commands-unported-methods-in-ported-modules`, whose PR reached its size limit. `@blazetrails/redis` does not port Redis' multi-element move commands:

- `Redis::Commands::Lists` (`vendor/redis/v6.1.1/lib/redis/commands/lists.rb`): `lmovem` (`:62`), `blmovem` (`:101`) and the private `_movem_amount_args` (`:401`).
- `Redis::Commands::SortedSets` (`commands/sorted_sets.rb`): `zmove` (`:259`), `bzmove` (`:297`), `zmovemember` (`:324`).
- `Redis::Distributed` (`distributed.rb`): `lmovem` (`:619`), `blmovem` (`:637`), `zmove` (`:1022`), `bzmove` (`:1030`), `zmovemember` (`:1037`), each through `ensure_same_node`.

The ported siblings are `lmove` / `blmove` in `packages/redis/lib/commands/lists.ts` and `zmpop` / `bzmpop` in `commands/sorted-sets.ts`. Size: about 170 LOC.

## Acceptance criteria

- Each method above is ported at its Rails name, line for line, with its `Distributed` delegation in Ruby order.
- `packages/redis/test/redis/commands.trails.test.ts` covers the command each sends, the timeout of `blmovem` and `bzmove`, and the `ArgumentError`s.
