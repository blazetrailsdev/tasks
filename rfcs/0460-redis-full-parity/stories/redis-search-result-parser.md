---
title: "redis: port the search result classes and ResultParser"
status: in-progress
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-search
packages: ["redis"]
deps: []
deps-rfc: []
est-loc: 640
priority: null
pr: trails#11944
claim: "2026-12-27T17:49:01Z"
assignee: "complete-as-much-rfc-0460-as-you-can-in-34d2"
blocked-by: null
closed-reason: null
---

## Context

Part of `Redis::Commands::Search`, none of which `@blazetrails/redis` ports. Ruby, under
`vendor/redis/v6.1.1/lib/redis/commands/modules/search/`: `result.rb`.

`SearchResult`, `AggregateResult` and `HybridResult` include `Enumerable`, and `Document` defines `==` and `hash`. `ResultParser` takes both reply shapes: a flat Array under RESP2 and a map under RESP3.

`test/modules/search_offline_test.rb` (25 of 80): `search_resp2_basic`, `search_resp2_nocontent`, `search_resp2_with_scores`, `search_resp2_with_scores_and_nocontent`, `search_score_explainscore_keeps_explanation_with_float_score`, `search_decode_fields_parses_json`, `search_decode_fields_falls_back_on_non_json`, `search_decode_fields_with_symbol_keys_resp2`, `search_decode_fields_with_symbol_keys_resp3`, `search_resp3_map`, `search_resp3_exposes_server_warnings`, `search_warnings_default_to_empty`, `aggregate_resp2_rows`, `aggregate_with_cursor`, `aggregate_collect_column_resp2_entries_become_hashes`, `aggregate_collect_column_resp3_entries_stay_hashes`, `aggregate_array_of_scalars_column_is_left_untouched`, `hybrid_resp3_map`, `hybrid_resp2_flat_array`, `hybrid_cursor_reply`, `hashify_info`, `config_get_nested_pairs`, `syndump`, `spellcheck_resp2`, `spellcheck_resp3`.

## Acceptance criteria

- [ ] Each class and method is ported line for line at its Ruby name, as a member of `Redis::Commands::Search`.
- [ ] The offline tests named above are ported to `packages/redis/test/modules/search-offline.test.ts` under their Ruby names. They need no server.
