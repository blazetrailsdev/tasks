---
title: "redis: port the FT.* commands and Search::Index"
status: in-progress
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-search
packages: ["redis"]
deps:
  [
    "redis-commands-json-module",
    "redis-search-query",
    "redis-search-aggregation",
    "redis-search-result-parser",
    "redis-search-hybrid-query",
  ]
deps-rfc: []
est-loc: 900
priority: null
pr: trails#11944
claim: "2026-12-27T17:49:01Z"
assignee: "complete-as-much-rfc-0460-as-you-can-in-34d2"
blocked-by: null
closed-reason: null
---

## Context

Joins the search classes to the client. `Redis::Commands` includes `Search` (`vendor/redis/v6.1.1/lib/redis/commands.rb:40`).

- `vendor/redis/v6.1.1/lib/redis/commands/modules/search/miscellaneous.rb`: 29 methods: `create_index` and the `FT.*` commands from `ft_create` to `ft_config_get`.
- `vendor/redis/v6.1.1/lib/redis/commands/modules/search/index.rb`: `Index`, which bundles a client, a schema and a key prefix. `Index#add` on a JSON index calls `json_set`, hence the dependency on the JSON story.
- `Redis::Distributed` defines no search command.

`test/modules/search_offline_test.rb` (17 of 80, the ones that need a client or an `Index`): `index_add_validates_numeric_via_alias`, `index_key_prefix_derivation`, `index_resolve_storage_type`, `index_add_uses_json_set_for_json_index`, `index_add_uses_hset_for_hash_index`, `ft_create_upcases_storage_type`, `ft_create_definition_without_type_falls_back_to_storage_type`, `resolve_storage_type_prefers_definition_then_storage_type`, `ft_hybrid_search_omits_dialect`, `index_search_does_not_leak_options_across_calls`, `index_search_empty_return_fields_falls_back_to_query`, `index_search_explicit_false_overrides_query_flag`, `sort_by_without_asc_defaults_to_ascending_consistently`, `ft_search_sort_by_asc_false_is_descending`, `ft_search_emits_timeout_infields_and_expander`, `ft_search_explain_score_without_with_scores_still_emits_with_scores`, `ft_search_explain_score_parses_resp2_score_column`.

## Acceptance criteria

- [ ] `packages/redis/lib/commands/modules/search.ts` and `search/{index,miscellaneous}.ts` are ported line for line, and `Search` is included in `Commands` between `Scripting` and `Server`.
- [ ] The offline tests named above are ported under their Ruby names, and `parity:test --missing` no longer lists `modules/search_offline_test.rb`.
