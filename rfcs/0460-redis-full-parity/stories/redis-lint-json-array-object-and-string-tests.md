---
title: "redis: port the rest of Lint::Json"
status: in-progress
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-lint-tests
packages: ["redis"]
deps: ["redis-commands-json-module"]
deps-rfc: []
est-loc: 290
priority: null
pr: trails#11944
claim: "2026-12-27T17:49:01Z"
assignee: "complete-as-much-rfc-0460-as-you-can-in-34d2"
blocked-by: null
closed-reason: null
---

## Context

`vendor/redis/v6.1.1/test/lint/json.rb` lines 270-523 holds 41 tests that `packages/redis/test/lint/` does not port. It is included by `distributed/commands_on_json_test.rb` and `modules/commands_on_json_test.rb`.

Tests: `arrindex_with_start_restricts_the_search`, `arrinsert_inserts_values_and_returns_new_length`, `arrinsert_with_a_negative_index`, `arrlen_returns_the_length`, `arrlen_on_missing_path_returns_no_matches`, `arrlen_on_non_array_match_returns_nil`, `arrpop_without_index_pops_the_last_element`, `arrpop_with_an_index`, `arrpop_with_raw_returns_unparsed_strings`, `arrpop_with_index_but_no_path_raises`, `arrtrim_keeps_the_range_and_returns_new_length`, `arrappend_with_legacy_path_returns_an_integer`, `arrindex_with_legacy_path_returns_an_integer`, `arrinsert_with_legacy_path_returns_an_integer`, `arrlen_with_legacy_path_returns_an_integer`, `arrpop_with_legacy_path_returns_a_single_value`, `arrtrim_with_legacy_path_returns_an_integer`, `numincrby_with_jsonpath_returns_an_array`, `numincrby_with_legacy_path_returns_a_scalar`, `numincrby_increments_a_float`, `numincrby_on_non_numeric_match_yields_nil`, `type_with_jsonpath_returns_an_array_of_type_strings`, `type_with_legacy_path_returns_a_single_type_string`, `type_without_a_path_returns_the_root_type`, `type_on_a_missing_path_returns_no_matches`, `objkeys_with_jsonpath_returns_an_array_of_key_arrays`, `objkeys_with_legacy_path_returns_a_key_array`, `objkeys_on_non_object_match_yields_nil`, `objlen_with_jsonpath_returns_an_array`, `objlen_with_legacy_path_returns_an_integer`, `strlen_with_jsonpath_returns_an_array`, `strlen_with_legacy_path_returns_an_integer`, `strappend_appends_and_returns_new_length`, `strappend_with_legacy_path_returns_an_integer`, `strappend_with_raw_value`, `toggle_flips_a_boolean`, `toggle_on_non_boolean_match_yields_nil`, `debug_memory_without_a_path_returns_an_integer`, `debug_memory_with_jsonpath_returns_an_array`, `debug_memory_with_legacy_path_returns_an_integer`, `debug_memory_on_missing_key_returns_zero`.

The first half and both including files land with `redis-commands-json-module`.

## Acceptance criteria

- [ ] Every test named above is ported under its Ruby name, with its assertions and its `target_version` / `omit_version` guards (`t.targetVersion`, `t.omitVersion`).
- [ ] A reply that differs from the gem is fixed in `packages/redis/lib` in the same PR, never by changing the assertion.
- [ ] No ported test skips against the `redis:8.12` server CI runs.
