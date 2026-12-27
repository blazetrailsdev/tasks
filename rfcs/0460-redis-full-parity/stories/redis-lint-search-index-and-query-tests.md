---
title: "redis: port Lint::Search's index and query tests"
status: in-progress
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-lint-tests
packages: ["redis"]
deps: ["redis-commands-search-module", "redis-lint-modules-count-in-parity-test"]
deps-rfc: []
est-loc: 620
priority: null
pr: trails#11944
claim: "2026-12-27T17:49:01Z"
assignee: "complete-as-much-rfc-0460-as-you-can-in-34d2"
blocked-by: null
closed-reason: null
---

## Context

`vendor/redis/v6.1.1/test/lint/search.rb` lines 69-602 holds 32 tests that `packages/redis/test/lint/` does not port. It is included by `modules/commands_on_search_test.rb`.

Tests: `add_and_search`, `delete_document`, `index_add_to_json_index`, `index_add_to_json_index_via_storage_type_with_typeless_definition`, `index_add_to_nested_json_index_with_full_document_shape`, `index_uses_definition_prefix_for_add_and_search`, `create_index_with_schema`, `alter_schema`, `query_return_resets_stale_decode_flags`, `index_search_empty_return_fields_keeps_query_return`, `index_search_per_call_false_disables_query_flag`, `index_search_does_not_persist_per_call_options`, `index_alter_adds_field`, `ft_info`, `drop_index`, `query_builder`, `text_match_multi_word_pattern_is_scoped_to_field`, `tag_eq_escapes_special_characters`, `text_match_escapes_wildcard_unless_raw`, `numeric_predicate_rejects_non_numeric_values`, `query_with_or_predicates`, `complex_nested_query`, `query_methods_with_return_and_scores`, `comprehensive_query_sorted`, `ft_search_nocontent`, `ft_search_limit`, `ft_search_with_scores`, `ft_search_with_return`, `ft_search_with_summarize`, `ft_search_with_highlight`, `ft_search_sortby`, `ft_search_with_scorer`.

## Acceptance criteria

- [ ] Every test named above is ported under its Ruby name, with its assertions and its `target_version` / `omit_version` guards (`t.targetVersion`, `t.omitVersion`).
- [ ] A reply that differs from the gem is fixed in `packages/redis/lib` in the same PR, never by changing the assertion.
- [ ] No ported test skips against the `redis:8.12` server CI runs.

## Notes

`redis:8.12` loads the search module, so these run on the CI server. This story also ports the module's setup and helpers (`:15-68`) and creates `test/modules/commands-on-search.test.ts`.
