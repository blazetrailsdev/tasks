---
title: "redis: port the RedisJSON commands"
status: in-progress
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-commands
packages: ["redis"]
deps: ["redis-hash-member-order-and-redundant-casts", "redis-lint-modules-count-in-parity-test"]
deps-rfc: []
est-loc: 800
priority: null
pr: trails#11944
claim: "2026-12-27T17:49:01Z"
assignee: "complete-as-much-rfc-0460-as-you-can-in-34d2"
blocked-by: null
closed-reason: null
---

## Context

`Redis::Commands` includes `Json` (`vendor/redis/v6.1.1/lib/redis/commands.rb:37`), which `@blazetrails/redis` does not port.

- Ruby: `vendor/redis/v6.1.1/lib/redis/commands/modules/json.rb` (22 commands and `json_path?`).
- `Redis::Distributed`: `json_set` to `json_debug_memory` (`distributed.rb:401-516`).
- `test/modules/commands_on_json_test.rb` (9): `get_in_pipeline_returns_parsed_object`, `set_with_nx_in_pipeline_resolves_to_boolean`, `mset_sets_multiple_documents`, `mset_updates_a_nested_path`, `mset_with_raw_values`, `mset_with_incomplete_triplet_raises`, `arrpop_in_pipeline_returns_parsed_value`, `numincrby_reshape_is_protocol_compatible`, `type_reshape_is_protocol_compatible`.
- `test/distributed/commands_on_json_test.rb` (1): `mset_cannot_be_distributed`.

`vendor/redis/v6.1.1/test/lint/json.rb` lines 10-269 holds 40 tests that `packages/redis/test/lint/` does not port. It is included by `distributed/commands_on_json_test.rb` and `modules/commands_on_json_test.rb`.

Tests: `set_returns_ok`, `set_with_raw_returns_ok`, `set_with_fpha_types`, `set_with_fpha_accepts_strings_case_insensitively`, `set_with_nx_and_fpha`, `set_with_invalid_fpha`, `set_and_get_whole_document`, `set_and_get_with_array_value`, `set_at_nested_path`, `get_single_path_returns_array_of_matches`, `get_multiple_paths_returns_hash_keyed_by_path`, `get_missing_key_returns_nil`, `set_with_nx_on_existing_path_returns_false`, `set_with_nx_on_missing_path_returns_true`, `set_with_xx_on_missing_path_returns_false`, `set_with_both_nx_and_xx_raises`, `set_with_raw_passes_encoded_json_through`, `set_without_raw_does_not_double_encode_a_string`, `get_with_raw_returns_unparsed_json_string`, `get_with_raw_on_missing_key_returns_nil`, `mget_returns_one_value_per_key_in_order`, `mget_accepts_an_array_of_keys`, `mget_returns_empty_match_for_missing_path`, `mget_with_raw_returns_unparsed_strings`, `del_with_path_deletes_matching_values`, `del_without_path_removes_the_key`, `del_on_missing_path_returns_zero`, `forget_deletes_like_del`, `clear_empties_containers_and_zeroes_numbers`, `clear_on_already_cleared_value_returns_zero`, `merge_creates_key_at_root`, `merge_adds_and_updates_fields`, `merge_with_null_deletes_a_field`, `merge_replaces_an_existing_array`, `merge_with_raw_value`, `arrappend_appends_values_and_returns_new_length`, `arrappend_with_raw_values`, `arrappend_on_non_array_match_returns_nil`, `arrindex_finds_a_scalar`, `arrindex_returns_minus_one_when_absent`.

## Acceptance criteria

- [ ] `json.rb` is ported to `packages/redis/lib/commands/modules/json.ts` line for line, and `Json` is included in `Commands` between `Lists` and `Pubsub`, as in `commands.rb`.
- [ ] `Distributed` gains the 22 delegations, in Ruby order. `json_mset` across nodes raises `CannotDistribute`.
- [ ] Every test named above is ported under its Ruby name, with its assertions and its `target_version` / `omit_version` guards (`t.targetVersion`, `t.omitVersion`).
- [ ] A reply that differs from the gem is fixed in `packages/redis/lib` in the same PR, never by changing the assertion.
- [ ] No ported test skips against the `redis:8.12` server CI runs.

## Notes

`redis:8.12` loads ReJSON, so `requireModule("ReJSON")` passes on the CI server. `test/helper.ts` already has `Modules` and `DistributedModules`.
