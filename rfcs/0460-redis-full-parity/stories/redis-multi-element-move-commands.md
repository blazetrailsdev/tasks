---
title: "redis: port zmove and zmovemember"
status: in-progress
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-commands
packages: ["redis"]
deps: ["redis-hash-member-order-and-redundant-casts"]
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11944
claim: "2026-12-27T17:49:01Z"
assignee: "complete-as-much-rfc-0460-as-you-can-in-34d2"
blocked-by: null
closed-reason: null
---

## Context

`lmovem`, `blmovem` and `bzmove` have landed. Still unported:

- `Redis::Commands::SortedSets` (`vendor/redis/v6.1.1/lib/redis/commands/sorted_sets.rb`): `zmove` (`:259`) and `zmovemember` (`:324`).
- `Redis::Distributed` (`distributed.rb`): `zmove` (`:1022`) and `zmovemember` (`:1037`), each through `ensure_same_node`.

The ported sibling is `bzmove` in `packages/redis/lib/commands/sorted-sets.ts` and `packages/redis/lib/distributed.ts`.
The gem's tests for both are in `lint/sorted_sets.rb`, which `redis-lint-sorted-sets-tests` ports.

## Acceptance criteria

- [ ] Both methods are ported line for line, with their `Distributed` delegations in Ruby order.
- [ ] `packages/redis/test/redis/commands.trails.test.ts` covers the command each sends and the `ArgumentError`s.
