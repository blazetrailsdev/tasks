---
title: "redis: port Lint::SortedSets's lex range, union, inter and diff tests"
status: draft
updated: 2026-12-27
rfc: "0000-redis-full-parity"
cluster: redis-lint-tests
packages: ["redis"]
deps: ["redis-lint-sorted-sets-tests"]
deps-rfc: []
est-loc: 420
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/redis/v6.1.1/test/lint/sorted_sets.rb` lines 633-1009 holds 31 tests that `packages/redis/test/lint/` does not port. It is included by `distributed/commands_on_sorted_sets_test.rb` and `redis/commands_on_sorted_sets_test.rb`.

`distributed/commands_on_sorted_sets_test.rb` overrides 19 of these, so its port passes them as `overriddenTests` (the shape of `test/lint/hyper-log-log.ts`): `zremrangebylex`, `zlexcount`, `zrangebylex`, `zrevrangebylex`, `zunion`, `zunion_with_weights`, `zunion_with_aggregate`, `zunionstore`, `zunionstore_with_weights`, `zunionstore_with_aggregate`, `zdiff`, `zdiffstore`, `zinter`, `zinter_with_weights`, `zinter_with_aggregate`, `zinterstore`, `zinterstore_with_weights`, `zinterstore_with_aggregate`, `zscan`.

Tests: `zremrangebylex`, `zlexcount`, `zrangebylex`, `zrevrangebylex`, `zcount`, `zunion`, `zunion_with_weights`, `zunion_with_aggregate`, `zunionstore`, `zunionstore_with_weights`, `zunionstore_with_aggregate`, `zunionstore_expand`, `zunion_with_count_aggregate`, `zunionstore_with_count_aggregate`, `zintercard`, `zintercard_with_single_key`, `zintercard_with_missing_key`, `variadic_zintercard_expand`, `zintercard_with_limit`, `zinter_with_count_aggregate`, `zinterstore_with_count_aggregate`, `zdiff`, `zdiffstore`, `zinter`, `zinter_with_weights`, `zinter_with_aggregate`, `zinterstore`, `zinterstore_with_weights`, `zinterstore_with_aggregate`, `zinterstore_expand`, `zscan`.

## Acceptance criteria

- [ ] Every test named above is ported under its Ruby name, with its assertions and its `target_version` / `omit_version` guards (`t.targetVersion`, `t.omitVersion`).
- [ ] A reply that differs from the gem is fixed in `packages/redis/lib` in the same PR, never by changing the assertion.
- [ ] No ported test skips against the `redis:8.12` server CI runs.
