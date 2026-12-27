---
title: "redis: port Lint::Search's aggregate, dictionary and field tests"
status: in-progress
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-lint-tests
packages: ["redis"]
deps: ["redis-lint-search-index-and-query-tests"]
deps-rfc: []
est-loc: 690
priority: null
pr: trails#11944
claim: "2026-12-27T17:49:01Z"
assignee: "complete-as-much-rfc-0460-as-you-can-in-34d2"
blocked-by: null
closed-reason: null
---

## Context

`vendor/redis/v6.1.1/test/lint/search.rb` lines 603-1262 holds 40 tests that `packages/redis/test/lint/` does not port. It is included by `modules/commands_on_search_test.rb`.

Tests: `ft_aggregate`, `ft_aggregate_groupby_with_request`, `ft_aggregate_apply`, `ft_aggregate_filter_and_sort`, `ft_aggregate_load`, `vector_similarity_knn`, `hybrid_search_knn`, `ft_search_query_with_timeout`, `ft_search_query_with_timeout_fail_policy`, `ft_search_query_with_timeout_return_strict_policy`, `ft_sugadd_and_sugget`, `ft_sugdel_and_suglen`, `ft_dictadd_del_dump`, `ft_tagvals`, `ft_spellcheck`, `index_spellcheck_accepts_keyword_options`, `ft_synupdate_and_syndump`, `index_synupdate_and_syndump`, `ft_alias_add_update_del`, `ft_aliaslist`, `ft_search_numeric_and_geo_filters`, `ft_search_geo_radius_with_params`, `geoshape_within_and_contains`, `geoshape_field_index_missing`, `create_index_with_stopwords`, `tag_field_case_sensitivity`, `phonetic_matcher`, `search_with_indonesian_language`, `withsuffixtrie_reflected_in_info`, `ft_search_sort_by_ascending_and_descending`, `ft_search_with_scores_returns_numeric_score`, `ft_search_return_field_with_alias`, `ft_search_return_field_decodes_under_alias`, `index_search_limit_fields_restricts_matching`, `index_search_limit_ids_accepts_logical_and_full_keys`, `ft_search_with_params`, `ft_explain`, `ft_config_set_and_get`, `ft_config_default_dialect_is_two`, `ft_search_nil_dialect_falls_back_to_default_not_server`.

## Acceptance criteria

- [ ] Every test named above is ported under its Ruby name, with its assertions and its `target_version` / `omit_version` guards (`t.targetVersion`, `t.omitVersion`).
- [ ] A reply that differs from the gem is fixed in `packages/redis/lib` in the same PR, never by changing the assertion.
- [ ] No ported test skips against the `redis:8.12` server CI runs.

## Notes

`redis:8.12` loads the search module, so these run on the CI server.
