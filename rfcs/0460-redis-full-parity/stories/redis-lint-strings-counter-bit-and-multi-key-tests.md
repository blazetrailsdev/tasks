---
title: "redis: port Lint::Strings from incr to the end"
status: in-progress
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-lint-tests
packages: ["redis"]
deps: ["redis-lint-strings-set-and-get-tests"]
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

`vendor/redis/v6.1.1/test/lint/strings.rb` lines 434-879 holds 49 tests that `packages/redis/test/lint/` does not port. It is included by `distributed/commands_on_strings_test.rb` and `redis/commands_on_strings_test.rb`.

`distributed/commands_on_strings_test.rb` overrides 9 of these, so its port passes them as `overriddenTests` (the shape of `test/lint/hyper-log-log.ts`): `bitfield`, `mget`, `mget_mapped`, `mapped_mget_in_a_pipeline_returns_hash`, `mset`, `mset_mapped`, `msetnx`, `msetnx_mapped`, `bitop`.

Tests: `incr`, `incrby`, `incrbyfloat`, `increx`, `increx_with_integer_selects_byint`, `increx_with_float_selects_byfloat`, `increx_mode_follows_the_ruby_type_of_by`, `increx_with_ubound_skips_out_of_bounds`, `increx_with_saturate_caps_at_the_bound`, `increx_with_lbound`, `increx_bounds_follow_the_mode`, `increx_with_expiration`, `increx_with_enx_preserves_existing_ttl`, `increx_with_persist`, `increx_with_invalid_option_combinations`, `decr`, `decrby`, `append`, `getbit`, `setbit`, `bitcount`, `bitcount_bits_range`, `bitrangeintarray`, `bitrangeintarray_bit_scale`, `bitrangeintarray_zeros`, `bitrangeintarray_limit`, `bitrangeintarray_wrong_type`, `getrange`, `lcs`, `lcs_with_len`, `lcs_with_idx`, `lcs_with_idx_minmatchlen_and_withmatchlen`, `lcs_with_missing_keys`, `setrange`, `setrange_with_non_string_value`, `strlen`, `digest`, `digest_is_stable_for_the_same_value`, `digest_changes_when_value_changes`, `digest_on_a_missing_key`, `bitfield`, `mget`, `mget_mapped`, `mapped_mget_in_a_pipeline_returns_hash`, `mset`, `mset_mapped`, `msetnx`, `msetnx_mapped`, `bitop`.

## Acceptance criteria

- [ ] Every test named above is ported under its Ruby name, with its assertions and its `target_version` / `omit_version` guards (`t.targetVersion`, `t.omitVersion`).
- [ ] A reply that differs from the gem is fixed in `packages/redis/lib` in the same PR, never by changing the assertion.
- [ ] No ported test skips against the `redis:8.12` server CI runs.
