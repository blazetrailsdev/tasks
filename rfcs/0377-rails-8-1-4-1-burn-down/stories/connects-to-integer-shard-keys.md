---
title: "connects-to-integer-shard-keys"
status: in-progress
updated: 2026-12-18
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11550
claim: "2026-12-18T15:51:19Z"
assignee: "connects-to-integer-shard-keys"
blocked-by: null
closed-reason: null
---

## Context

`ConnectionHandlersShardingDbTest#test_establish_connection_using_3_levels_config_with_integer_keys`
(`vendor/rails/v8.1.4.1/activerecord/test/cases/connection_adapters/connection_handlers_sharding_db_test.rb:110`)
calls `connects_to(shards: { 0 => ..., 1 => ... })` with `default_shard = 0` and expects
`shard_names == [0, 1]`. trails' `connectsTo` (`packages/activerecord/lib/connection-handling.ts:34-60`)
types `shards` as a `Record<string, ...>` and walks it with `Object.keys`, so Integer shard keys
become Strings. The test is parked as `it.skip` with `BLOCKED:` naming this story in
`packages/activerecord/test/cases/connection-adapters/connection-handlers-sharding-db.test.ts`.

## Acceptance criteria

- [ ] `connectsTo` accepts a `Map` (or ruby-compat `Hash`) for `shards`, keeping non-String keys,
      as `connection_handling.rb#connects_to` does.
- [ ] `establish connection using 3 levels config with integer keys` runs and passes.
