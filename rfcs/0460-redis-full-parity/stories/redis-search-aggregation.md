---
title: "redis: port AggregateRequest, Reducers and Cursor"
status: in-progress
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-search
packages: ["redis"]
deps: ["redis-search-schema-fields-and-index-definition"]
deps-rfc: []
est-loc: 420
priority: null
pr: trails#11944
claim: "2026-12-27T17:49:01Z"
assignee: "complete-as-much-rfc-0460-as-you-can-in-34d2"
blocked-by: null
closed-reason: null
---

## Context

Part of `Redis::Commands::Search`, none of which `@blazetrails/redis` ports. Ruby, under
`vendor/redis/v6.1.1/lib/redis/commands/modules/search/`: `aggregation.rb`.

`Asc` and `Desc` wrap a sort field; `Reducers` is a factory whose class methods each answer a `Reducers` instance.

`test/modules/search_offline_test.rb` (9 of 80): `aggregate_request_group_by_reduce`, `aggregate_request_load_before_dialect`, `aggregate_request_defaults_to_dialect_2`, `aggregate_request_apply_accepts_keyword_and_hash_forms`, `collect_reducer_fields_all`, `collect_reducer_explicit_fields_sort_and_limit`, `collect_reducer_distinct_is_placed_after_fields_and_counted`, `collect_reducer_plain_string_sort_is_ascending`, `collect_reducer_rejects_empty_fields`.

## Acceptance criteria

- [ ] Each class and method is ported line for line at its Ruby name, as a member of `Redis::Commands::Search`.
- [ ] The offline tests named above are ported to `packages/redis/test/modules/search-offline.test.ts` under their Ruby names. They need no server.
