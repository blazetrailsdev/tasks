---
title: "redis: port Lint::Streams's consumer group tests"
status: in-progress
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-lint-tests
packages: ["redis"]
deps: ["redis-commands-streams-module"]
deps-rfc: []
est-loc: 830
priority: null
pr: trails#11944
claim: "2026-12-27T17:49:01Z"
assignee: "complete-as-much-rfc-0460-as-you-can-in-34d2"
blocked-by: null
closed-reason: null
---

## Context

`vendor/redis/v6.1.1/test/lint/streams.rb` lines 852-1633 holds 60 tests that `packages/redis/test/lint/` does not port. It is included by `redis/commands_on_streams_test.rb`.

Tests: `xgroup_with_create_subcommand`, `xgroup_with_create_subcommand_and_mkstream_option`, `xgroup_with_create_subcommand_and_existed_stream_key`, `xgroup_with_setid_subcommand`, `xgroup_with_create_subcommand_and_entriesread_option`, `xgroup_with_create_subcommand_and_mkstream_and_entriesread_options`, `xgroup_with_setid_subcommand_and_entriesread_option`, `xgroup_with_destroy_subcommand`, `xgroup_with_delconsumer_subcommand`, `xgroup_with_invalid_arguments`, `xreadgroup_with_a_key`, `xreadgroup_with_multiple_keys`, `xreadgroup_with_count_option`, `xreadgroup_with_noack_option`, `xreadgroup_with_claim_option`, `xreadgroup_with_block_option`, `xreadgroup_with_max_count_option`, `xreadgroup_with_max_size_option`, `xreadgroup_with_invalid_max_count_and_max_size`, `xreadgroup_with_invalid_arguments`, `xreadgroup_a_trimmed_entry`, `xack_with_a_entry_id`, `xack_with_splatted_entry_ids`, `xack_with_arrayed_entry_ids`, `xackdel_with_splatted_entry_ids`, `xackdel_with_arrayed_entry_ids`, `xackdel_on_a_missing_key`, `xackdel_defaults_to_keepref`, `xackdel_with_keepref`, `xackdel_with_delref`, `xackdel_with_acked`, `xackdel_with_incompatible_options`, `xackdel_with_invalid_arguments`, `xnack_with_fail_mode`, `xnack_with_silent_and_fatal_modes_and_arrayed_ids`, `xnack_ignores_non_pending_ids`, `xnack_released_entries_are_immediately_claimable`, `xnack_with_retrycount`, `xnack_with_force`, `xnack_with_invalid_mode`, `xack_with_invalid_arguments`, `xclaim_with_splatted_entry_ids`, `xclaim_with_arrayed_entry_ids`, `xclaim_with_idle_option`, `xclaim_with_time_option`, `xclaim_with_retrycount_option`, `xclaim_with_force_option`, `xclaim_with_justid_option`, `xclaim_with_invalid_arguments`, `xautoclaim`, `xautoclaim_with_justid_option`, `xautoclaim_with_count_option`, `xautoclaim_with_larger_interval`, `xautoclaim_with_deleted_entry`, `xautoclaim_with_deleted_entry_and_justid_option`, `xpending`, `xpending_with_range_options`, `xpending_with_exclusive_range_options`, `xpending_with_range_and_idle_options`, `xpending_with_range_and_consumer_options`.

`test/redis/commands_on_streams_test.rb` adds 2 of its own, against a mocked Redis 6.2: `xautoclaim_tolerates_the_two_element_reply_of_redis_6_2`, `xautoclaim_with_justid_tolerates_the_two_element_reply_of_redis_6_2`.

## Acceptance criteria

- [ ] Every test named above is ported under its Ruby name, with its assertions and its `target_version` / `omit_version` guards (`t.targetVersion`, `t.omitVersion`).
- [ ] A reply that differs from the gem is fixed in `packages/redis/lib` in the same PR, never by changing the assertion.
- [ ] No ported test skips against the `redis:8.12` server CI runs.
