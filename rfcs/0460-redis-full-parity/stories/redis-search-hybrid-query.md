---
title: "redis: port the hybrid search query classes"
status: in-progress
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-search
packages: ["redis"]
deps: []
deps-rfc: []
est-loc: 320
priority: null
pr: trails#11944
claim: "2026-12-27T17:49:01Z"
assignee: "complete-as-much-rfc-0460-as-you-can-in-34d2"
blocked-by: null
closed-reason: null
---

## Context

Part of `Redis::Commands::Search`, none of which `@blazetrails/redis` ports. Ruby, under
`vendor/redis/v6.1.1/lib/redis/commands/modules/search/`: `hybrid.rb`.

`CombinationMethods` and `VectorSearchMethods` are modules of constants. The commands that take these classes come with `redis-commands-search-module`.

`test/modules/search_offline_test.rb` (2 of 80): `combine_method_emits_zero_valued_params`, `combine_method_omits_nil_params`.

## Acceptance criteria

- [ ] Each class and method is ported line for line at its Ruby name, as a member of `Redis::Commands::Search`.
- [ ] The offline tests named above are ported to `packages/redis/test/modules/search-offline.test.ts` under their Ruby names. They need no server.
