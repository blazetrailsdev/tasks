---
title: "redis: port Lint::SortedSets from zadd to zmovemember"
status: in-progress
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-lint-tests
packages: ["redis"]
deps: ["redis-lint-modules-count-in-parity-test", "redis-multi-element-move-commands"]
deps-rfc: []
est-loc: 660
priority: null
pr: trails#11944
claim: "2026-12-27T17:49:01Z"
assignee: "complete-as-much-rfc-0460-as-you-can-in-34d2"
blocked-by: null
closed-reason: null
---

## Context

`vendor/redis/v6.1.1/test/lint/sorted_sets.rb` lines 5-632 holds 37 tests that `packages/redis/test/lint/` does not port. It is included by `distributed/commands_on_sorted_sets_test.rb` and `redis/commands_on_sorted_sets_test.rb`.

`distributed/commands_on_sorted_sets_test.rb` overrides 3 of these, so its port passes them as `overriddenTests` (the shape of `test/lint/hyper-log-log.ts`): `zrangestore`, `zpopmax`, `zpopmin`.

Tests: `zadd`, `zadd_keywords`, `variadic_zadd`, `variadic_zadd_keywords`, `zrem`, `variadic_zrem`, `zincrby`, `zrank`, `zrevrank`, `zrank_with_score_for_a_missing_member`, `zrevrank_with_score_for_a_missing_member`, `zrange`, `zrange_with_byscore`, `zrange_with_bylex`, `zrangestore`, `zrevrange`, `zrangebyscore`, `zrevrangebyscore`, `zrangebyscore_with_limit`, `zrevrangebyscore_with_limit`, `zrangebyscore_with_withscores`, `zrevrangebyscore_with_withscores`, `zcard`, `zscore`, `zmscore`, `zrandmember`, `zremrangebyrank`, `zremrangebyscore`, `zpopmax`, `zpopmin`, `bzmpop`, `zmpop`, `zmove`, `zmove_byscore`, `zmove_argument_errors`, `zmovemember`, `zmovemember_nx_xx`.

## Acceptance criteria

- [ ] Both including files run the module.
- [ ] Every test named above is ported under its Ruby name, with its assertions and its `target_version` / `omit_version` guards (`t.targetVersion`, `t.omitVersion`).
- [ ] A reply that differs from the gem is fixed in `packages/redis/lib` in the same PR, never by changing the assertion.
- [ ] No ported test skips against the `redis:8.12` server CI runs.
