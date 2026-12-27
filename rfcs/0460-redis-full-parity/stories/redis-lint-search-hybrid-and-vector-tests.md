---
title: "redis: port Lint::Search's profile, reducer, hybrid and vector tests"
status: in-progress
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-lint-tests
packages: ["redis"]
deps: ["redis-lint-search-index-and-query-tests"]
deps-rfc: []
est-loc: 670
priority: null
pr: trails#11944
claim: "2026-12-27T17:49:01Z"
assignee: "complete-as-much-rfc-0460-as-you-can-in-34d2"
blocked-by: null
closed-reason: null
---

## Context

`vendor/redis/v6.1.1/test/lint/search.rb` lines 1263-1906 holds 31 tests that `packages/redis/test/lint/` does not port. It is included by `modules/commands_on_search_test.rb`.

Tests: `ft_profile_search`, `ft_aggregate_reducers`, `ft_aggregate_collect`, `ft_aggregate_sort_by_directions_and_max`, `ft_aggregate_add_scores`, `ft_aggregate_with_cursor`, `hybrid_basic`, `hybrid_combine_linear_with_limit`, `hybrid_combine_rrf`, `hybrid_post_processing_limit`, `hybrid_post_processing_load`, `hybrid_post_processing_load_apply_sortby`, `hybrid_post_processing_groupby`, `hybrid_vsim_knn`, `hybrid_vsim_range`, `hybrid_vsim_filter`, `hybrid_search_scorer`, `hybrid_search_score_alias`, `hybrid_vsim_score_alias`, `hybrid_with_timeout`, `hybrid_with_cursor`, `index_hybrid_search`, `svs_vamana_basic_knn`, `svs_vamana_distance_metrics`, `svs_vamana_build_parameters`, `svs_vamana_lvq8_compression`, `svs_vamana_search_window_size`, `hnsw_sq8_compression`, `hnsw_sq8_default_and_zero_training_threshold`, `hnsw_sq8_alter_schema_add`, `hnsw_sq8_server_side_validation`.

## Acceptance criteria

- [ ] Every test named above is ported under its Ruby name, with its assertions and its `target_version` / `omit_version` guards (`t.targetVersion`, `t.omitVersion`).
- [ ] A reply that differs from the gem is fixed in `packages/redis/lib` in the same PR, never by changing the assertion.
- [ ] No ported test skips against the `redis:8.12` server CI runs, except `test_hybrid_with_cursor`, on the gem's own condition.

## Notes

`redis:8.12` loads the search module, so these run on the CI server. `test_hybrid_with_cursor` skips itself on 8.11 and later, where the server rejects `WITHCURSOR` (`search.rb:1640`). Port that condition; it is the only test in this RFC that skips there.
