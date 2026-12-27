---
title: "redis: port Lint::Strings from set to increx"
status: in-progress
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-lint-tests
packages: ["redis"]
deps: ["redis-lint-modules-count-in-parity-test"]
deps-rfc: []
est-loc: 480
priority: null
pr: trails#11944
claim: "2026-12-27T17:49:01Z"
assignee: "complete-as-much-rfc-0460-as-you-can-in-34d2"
blocked-by: null
closed-reason: null
---

## Context

`vendor/redis/v6.1.1/test/lint/strings.rb` lines 9-433 holds 49 tests that `packages/redis/test/lint/` does not port. It is included by `distributed/commands_on_strings_test.rb` and `redis/commands_on_strings_test.rb`.

Tests: `set_and_get`, `set_and_get_with_newline_characters`, `set_and_get_with_non_string_value`, `set_and_get_with_ascii_characters`, `set_with_ex`, `set_with_px`, `set_with_exat`, `set_with_pxat`, `set_with_nx`, `set_with_xx`, `set_with_keepttl`, `set_with_get`, `set_with_ifeq_matching`, `set_with_ifeq_not_matching`, `set_with_ifne_matching`, `set_with_ifne_not_matching`, `set_with_ifdeq_matching`, `set_with_ifdeq_not_matching`, `set_with_ifdne_matching`, `set_with_ifdne_not_matching`, `set_with_ifeq_and_get`, `set_with_get_preserves_a_previous_value_of_ok`, `set_with_get_on_a_missing_key_returns_nil_not_false`, `set_with_ifeq_false_is_a_comparison_value_not_a_missing_condition`, `set_with_ifeq_false_does_not_match_a_different_value`, `set_with_incompatible_condition_options`, `setex`, `setex_with_non_string_value`, `psetex`, `psetex_with_non_string_value`, `getex`, `getdel`, `delex`, `delex_on_a_missing_key`, `delex_with_ifeq_matching`, `delex_with_ifeq_not_matching`, `delex_with_ifne_matching`, `delex_with_ifne_not_matching`, `delex_with_ifdeq_matching`, `delex_with_ifdeq_not_matching`, `delex_with_ifdne_matching`, `delex_with_ifdne_not_matching`, `delex_with_ifeq_false_is_a_comparison_value_not_a_missing_condition`, `delex_with_ifeq_false_does_not_match_a_different_value`, `delex_with_incompatible_condition_options`, `getset`, `getset_with_non_string_value`, `setnx`, `setnx_with_non_string_value`.

## Acceptance criteria

- [ ] `test/redis/commands-on-strings.test.ts` exists, and both including files run the module.
- [ ] Every test named above is ported under its Ruby name, with its assertions and its `target_version` / `omit_version` guards (`t.targetVersion`, `t.omitVersion`).
- [ ] A reply that differs from the gem is fixed in `packages/redis/lib` in the same PR, never by changing the assertion.
- [ ] No ported test skips against the `redis:8.12` server CI runs.
