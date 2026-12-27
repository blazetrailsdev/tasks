---
title: "redis: port Lint::Sets"
status: in-progress
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-lint-tests
packages: ["redis"]
deps: ["redis-lint-modules-count-in-parity-test"]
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

`vendor/redis/v6.1.1/test/lint/sets.rb` holds 72 tests that `packages/redis/test/lint/` does not port. It is included by `distributed/commands_on_sets_test.rb` and `redis/commands_on_sets_test.rb`.

`distributed/commands_on_sets_test.rb` overrides 8 of these, so its port passes them as `overriddenTests` (the shape of `test/lint/hyper-log-log.ts`): `smove`, `sinter`, `sinterstore`, `sunion`, `sunionstore`, `sdiff`, `sdiffstore`, `sscan`.

Tests: `sadd`, `sadd?`, `variadic_sadd`, `variadic_sadd?`, `srem`, `srem?`, `variadic_srem`, `variadic_srem?`, `spop`, `spop_with_positive_count`, `scard`, `sismember`, `smismember`, `smembers`, `srandmember`, `srandmember_with_positive_count`, `srandmember_with_negative_count`, `smove`, `sinter`, `variadic_smove_expand`, `variadic_sinter_expand`, `sinterstore`, `variadic_sinterstore_expand`, `sunion`, `variadic_sunion_expand`, `sunionstore`, `variadic_sunionstore_expand`, `sdiff`, `variadic_sdiff_expand`, `sdiffstore`, `variadic_sdiffstore_expand`, `sdiffcard`, `sdiffcard_with_single_key`, `variadic_sdiffcard_expand`, `sdiffcard_with_limit`, `sunioncard`, `sunioncard_with_single_key`, `variadic_sunioncard_expand`, `sunioncard_with_approx`, `sunioncard_with_limit`, `sintercard`, `sintercard_with_single_key`, `sintercard_with_missing_key`, `variadic_sintercard_expand`, `sintercard_with_limit`, `sscan`, `sexpire`, `sexpire_with_zero_ttl`, `sexpire_options`, `sexpire_with_multiple_conditions`, `sexpire_with_wrong_type`, `spexpire`, `spexpire_with_zero_ttl`, `spexpire_options`, `spexpire_with_multiple_conditions`, `sexpireat`, `sexpireat_with_past_timestamp`, `sexpireat_options`, `sexpireat_with_multiple_conditions`, `spexpireat`, `spexpireat_with_past_timestamp`, `spexpireat_options`, `spexpireat_with_multiple_conditions`, `sttl`, `spttl`, `sexpiretime`, `spexpiretime`, `spersist`, `saddex`, `saddex_expiration_options`, `saddex_conditions`, `saddex_with_conflicting_options`.

`sdiffcard`, `sunioncard`, `saddex` and `sexpire` to `spersist` are only covered today by the command each sends (`commands.trails.test.ts`), so expect reply differences there.

## Acceptance criteria

- [ ] `test/redis/commands-on-sets.test.ts` exists, and both including files run the module.
- [ ] Every test named above is ported under its Ruby name, with its assertions and its `target_version` / `omit_version` guards (`t.targetVersion`, `t.omitVersion`).
- [ ] A reply that differs from the gem is fixed in `packages/redis/lib` in the same PR, never by changing the assertion.
- [ ] No ported test skips against the `redis:8.12` server CI runs.
