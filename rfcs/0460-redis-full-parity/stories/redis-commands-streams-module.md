---
title: "redis: port the stream commands"
status: in-progress
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-commands
packages: ["redis"]
deps: ["redis-lint-modules-count-in-parity-test"]
deps-rfc: []
est-loc: 900
priority: null
pr: trails#11944
claim: "2026-12-27T17:49:01Z"
assignee: "complete-as-much-rfc-0460-as-you-can-in-34d2"
blocked-by: null
closed-reason: null
---

## Context

`Redis::Commands` includes `Streams` (`vendor/redis/v6.1.1/lib/redis/commands.rb:44`), which `@blazetrails/redis` does not port.

- Ruby: `vendor/redis/v6.1.1/lib/redis/commands/streams.rb` (19 commands, plus the private `xstream_ref_policy_token` and `_xread`).
- `commands.rb`: `HashifyStreams` (`:214`), `EMPTY_STREAM_RESPONSE` (`:223`), `HashifyStreamEntries` (`:227`), `HashifyStreamAutoclaim` (`:235`), `HashifyStreamAutoclaimJustId` (`:245`), `HashifyStreamPendings` (`:253`), `HashifyStreamPendingDetails` (`:262`).
- `Redis::Distributed` defines no stream command.

`vendor/redis/v6.1.1/test/lint/streams.rb` lines 13-413 holds 40 tests that `packages/redis/test/lint/` does not port. It is included by `redis/commands_on_streams_test.rb`.

Tests: `xinfo_with_stream_subcommand`, `xinfo_with_groups_subcommand`, `xinfo_with_consumers_subcommand`, `xinfo_with_invalid_arguments`, `xsetid`, `xsetid_with_entriesadded_and_maxdeletedid_options`, `xsetid_with_id_smaller_than_the_last_entry`, `xadd_with_entry_as_splatted_params`, `xadd_with_entry_as_a_hash_literal`, `xadd_with_entry_id_option`, `xadd_with_invalid_entry_id_option`, `xadd_with_old_entry_id_option`, `xadd_with_maxlen_and_approximate_option`, `xadd_with_minid_and_approximate_option`, `xadd_with_both_maxlen_and_minid`, `xadd_with_limit_option`, `xadd_with_nomkstream_option`, `xadd_with_invalid_arguments`, `xadd_with_idmp_option`, `xadd_with_idmpauto_option`, `xadd_with_idmp_and_trimming`, `xadd_with_invalid_idmp_arguments`, `xcfgset`, `xadd_with_keepref_policy`, `xadd_with_delref_policy`, `xadd_with_acked_policy`, `xadd_with_invalid_policy`, `xtrim`, `xtrim_with_approximate_option`, `xtrim_with_limit_option`, `xtrim_with_maxlen_strategy`, `xtrim_with_minid_strategy`, `xtrim_with_approximate_minid_strategy`, `xtrim_with_invalid_strategy`, `xtrim_with_keepref_policy`, `xtrim_with_delref_policy`, `xtrim_with_acked_policy`, `xtrim_with_invalid_policy`, `xtrim_with_not_existed_stream`, `xtrim_with_invalid_arguments`.

## Acceptance criteria

- [ ] All 21 methods are ported at their Ruby names in `packages/redis/lib/commands/streams.ts`, and `Streams` is included in `Commands` between `SortedSets` and `Strings`.
- [ ] `xread` and `xreadgroup` with `block:` go through `sendBlockingCommand`, as `_xread` does.
- [ ] Every test named above is ported under its Ruby name, with its assertions and its `target_version` / `omit_version` guards (`t.targetVersion`, `t.omitVersion`).
- [ ] A reply that differs from the gem is fixed in `packages/redis/lib` in the same PR, never by changing the assertion.
- [ ] No ported test skips against the `redis:8.12` server CI runs.
