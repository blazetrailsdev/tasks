---
title: "redis: port the rest of the server commands and their tests"
status: in-progress
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-commands
packages: ["redis"]
deps: ["redis-hash-member-order-and-redundant-casts"]
deps-rfc: []
est-loc: 820
priority: null
pr: trails#11944
claim: "2026-12-27T17:49:01Z"
assignee: "complete-as-much-rfc-0460-as-you-can-in-34d2"
blocked-by: null
closed-reason: null
---

## Context

`config`, `shutdown`, `slaveof` and `function` have landed since this story was filed. What is left of
`vendor/redis/v6.1.1/lib/redis/commands/server.rb`: `bgsave` (`:16`), `waitaof` (`:179`), `hotkeys_start` / `_get` / `_stop` / `_reset`
(`:208-261`), `slowlog` (`:310`), `sync` (`:317`), and `monitor` (`:132`). `parity:api`
lists `monitor` only under `pipeline.rb`, because it pairs the other rows with the private `_monitor` field of
`redis.ts`; no `Redis#monitor` command exists.

- `Redis::Distributed`: `bgsave` (`distributed.rb:83`), `hotkeys_*` (`:122-136`), `waitaof` (`:145`).
- Reply lambdas in `commands.rb`: `HashifyHotkeys` (`:327`), and `HashifyClusterNodeInfo`, `HashifyClusterSlots`, `HashifyClusterNodes` and `HashifyClusterSlaves` (`:273-317`). No library file here calls the four cluster ones; they are constants of `Redis::Commands` that redis-clustering reads.

48 tests, none of them ported:

- `vendor/redis/v6.1.1/test/redis/remote_server_control_commands_test.rb` (34): `info`, `info_commandstats`, `waitaof`, `waitaof_with_local_fsync`, `waitaof_with_numlocal_when_aof_is_disabled`, `waitaof_returns_when_the_timeout_expires`, `waitaof_sends_the_arguments_in_order`, `waitaof_in_pipeline`, `hotkeys_start_get_stop_reset`, `hotkeys_start_with_a_single_metric_omits_the_other_fields`, `hotkeys_start_twice_raises`, `hotkeys_reset_while_active_raises`, `hotkeys_start_with_slots_outside_cluster_mode_raises`, `hotkeys_start_sends_the_arguments_in_order`, `hotkeys_start_omits_empty_slots`, `hotkeys_start_requires_a_metric`, `hotkeys_get_in_pipeline`, `info_with_a_single_section`, `info_with_nil_section_behaves_like_no_section`, `info_with_multiple_sections`, `info_with_commandstats_and_another_section_is_not_nested`, `monitor_redis`, `monitor_returns_value_for_break`, `echo`, `debug`, `object`, `sync`, `slowlog`, `client`, `client_list`, `client_kill`, `client_getname_and_setname`, `cluster_slot_stats_sends_the_subcommand_and_arguments`, `cluster_slot_stats_hashifies_the_per_slot_metrics`.
- `vendor/redis/v6.1.1/test/distributed/remote_server_control_commands_test.rb` (8): `info`, `info_with_multiple_sections`, `info_commandstats`, `waitaof`, `monitor`, `hotkeys_commands_are_not_supported`, `echo`, `time`.
- `vendor/redis/v6.1.1/test/redis/persistence_control_commands_test.rb` (3): `save`, `bgsave`, `lastsave`.
- `vendor/redis/v6.1.1/test/distributed/persistence_control_commands_test.rb` (3): `save`, `bgsave`, `lastsave`.

## Acceptance criteria

- [ ] Each command is a method of `packages/redis/lib/commands/server.ts` at its Ruby position, with its `Distributed` method in Ruby order and the lambdas above in `commands.ts`.
- [ ] `monitor` sends MONITOR on `client.pubsub` and yields each `next_event`, as `server.rb:132-141` does. It is typed on `PipelinedConnection` too, which includes `Commands`.
- [ ] All 48 tests are ported under their Ruby names and pass against `redis:8.12`.
- [ ] `pnpm parity:test --package redis --missing` no longer lists the four files.
