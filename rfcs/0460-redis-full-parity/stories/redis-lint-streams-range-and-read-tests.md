---
title: "redis: port Lint::Streams from xdel to xread"
status: in-progress
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-lint-tests
packages: ["redis"]
deps: ["redis-commands-streams-module"]
deps-rfc: []
est-loc: 460
priority: null
pr: trails#11944
claim: "2026-12-27T17:49:01Z"
assignee: "complete-as-much-rfc-0460-as-you-can-in-34d2"
blocked-by: null
closed-reason: null
---

## Context

`vendor/redis/v6.1.1/test/lint/streams.rb` lines 414-851 holds 47 tests that `packages/redis/test/lint/` does not port. It is included by `redis/commands_on_streams_test.rb`.

Tests: `xdel_with_splatted_entry_ids`, `xdel_with_arrayed_entry_ids`, `xdel_with_invalid_entry_ids`, `xdel_with_invalid_arguments`, `xdelex_with_splatted_entry_ids`, `xdelex_with_arrayed_entry_ids`, `xdelex_on_a_missing_key`, `xdelex_defaults_to_keepref`, `xdelex_with_keepref`, `xdelex_with_delref`, `xdelex_with_acked`, `xdelex_with_incompatible_options`, `xdelex_with_invalid_arguments`, `xrange`, `xrange_with_start_option`, `xrange_with_end_option`, `xrange_with_start_and_end_options`, `xrange_with_incomplete_entry_id_options`, `xrange_with_count_option`, `xrange_with_exclusive_range_options`, `xrange_with_not_existed_stream_key`, `xrange_with_invalid_entry_id_options`, `xrange_with_invalid_arguments`, `xrevrange`, `xrevrange_with_start_option`, `xrevrange_with_end_option`, `xrevrange_with_start_and_end_options`, `xrevrange_with_incomplete_entry_id_options`, `xrevrange_with_count_option`, `xrevrange_with_exclusive_range_options`, `xrevrange_with_not_existed_stream_key`, `xrevrange_with_invalid_entry_id_options`, `xrevrange_with_invalid_arguments`, `xlen`, `xlen_with_not_existed_key`, `xlen_with_invalid_key`, `xread_with_a_key`, `xread_with_multiple_keys`, `xread_with_count_option`, `xread_with_max_count_option`, `xread_with_count_and_max_count_options`, `xread_with_max_size_option`, `xread_with_max_count_and_block_options`, `xread_with_invalid_max_count_and_max_size`, `xread_with_block_option`, `xread_does_not_raise_timeout_error_when_the_block_option_is_zero_msec`, `xread_with_invalid_arguments`.

## Acceptance criteria

- [ ] Every test named above is ported under its Ruby name, with its assertions and its `target_version` / `omit_version` guards (`t.targetVersion`, `t.omitVersion`).
- [ ] A reply that differs from the gem is fixed in `packages/redis/lib` in the same PR, never by changing the assertion.
- [ ] No ported test skips against the `redis:8.12` server CI runs.
