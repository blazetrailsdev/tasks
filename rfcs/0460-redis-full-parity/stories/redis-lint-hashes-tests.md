---
title: "redis: port Lint::Hashes"
status: in-progress
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-lint-tests
packages: ["redis"]
deps: ["redis-lint-modules-count-in-parity-test", "redis-hash-member-order-and-redundant-casts"]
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

`vendor/redis/v6.1.1/test/lint/hashes.rb` holds 70 tests that `packages/redis/test/lint/` does not port. It is included by `distributed/commands_on_hashes_test.rb` and `redis/commands_on_hashes_test.rb`.

`distributed/commands_on_hashes_test.rb` overrides 1 of these, so its port passes them as `overriddenTests` (the shape of `test/lint/hyper-log-log.ts`): `mapped_hmget_in_a_pipeline_returns_hash`.

Tests: `hset_and_hget`, `variadic_hset`, `hset_with_empty_hash`, `hsetnx`, `hdel`, `splat_hdel`, `variadic_hdel`, `hgetdel`, `splat_hgetdel`, `variadic_hgetdel`, `hgetdel_with_a_missing_field`, `hgetdel_removes_the_key_when_the_last_field_is_deleted`, `hgetdel_on_a_missing_key`, `hgetdel_on_the_wrong_type`, `hgetex`, `hgetex_with_a_missing_field`, `hgetex_on_a_missing_key`, `hgetex_with_ex`, `hgetex_with_px`, `hgetex_with_exat`, `hgetex_with_pxat`, `hgetex_with_persist`, `hgetex_on_the_wrong_type`, `hgetex_with_incompatible_expiration_options`, `hsetex`, `variadic_hsetex`, `hsetex_with_a_hash`, `hsetex_with_ex`, `hsetex_with_px`, `hsetex_with_exat`, `hsetex_with_pxat`, `hsetex_with_keepttl`, `hsetex_with_fnx`, `hsetex_with_fxx`, `hsetex_with_incompatible_options`, `hsetex_on_the_wrong_type`, `hexists`, `hlen`, `hkeys`, `hrandfield`, `hvals`, `hgetall`, `hmset`, `hmset_with_invalid_arguments`, `mapped_hmset`, `hmget`, `hmget_mapped`, `mapped_hmget_in_a_pipeline_returns_hash`, `hincrby`, `hincrbyfloat`, `hstrlen`, `hscan`, `hexpire`, `httl`, `hpexpire`, `hpexpire_options`, `hpttl`, `hexpireat`, `hexpireat_with_past_timestamp`, `hexpireat_options`, `hpexpireat`, `hpexpireat_with_past_timestamp`, `hpexpireat_options`, `hexpiretime`, `hpexpiretime`, `hpersist`, `hexpire_options`, `hash_field_expiration_condition_is_exclusive`, `hash_field_expiration_accepts_array_form_fields`, `hash_field_expiration_coerces_time_values`.

`Redis::Distributed#hstrlen` (`vendor/redis/v6.1.1/lib/redis/distributed.rb:1280`) is unported and comes with `test_hstrlen`.

## Acceptance criteria

- [ ] `Distributed#hstrlen` is ported between its Ruby neighbours.
- [ ] `test/redis/commands-on-hashes.test.ts` exists, and both including files run the module.
- [ ] Every test named above is ported under its Ruby name, with its assertions and its `target_version` / `omit_version` guards (`t.targetVersion`, `t.omitVersion`).
- [ ] A reply that differs from the gem is fixed in `packages/redis/lib` in the same PR, never by changing the assertion.
- [ ] No ported test skips against the `redis:8.12` server CI runs.
