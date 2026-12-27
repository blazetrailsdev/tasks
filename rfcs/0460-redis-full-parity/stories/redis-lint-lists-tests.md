---
title: "redis: port Lint::Lists"
status: in-progress
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-lint-tests
packages: ["redis"]
deps: ["redis-lint-modules-count-in-parity-test"]
deps-rfc: []
est-loc: 360
priority: null
pr: trails#11944
claim: "2026-12-27T17:49:01Z"
assignee: "complete-as-much-rfc-0460-as-you-can-in-34d2"
blocked-by: null
closed-reason: null
---

## Context

`vendor/redis/v6.1.1/test/lint/lists.rb` holds 27 tests that `packages/redis/test/lint/` does not port. It is included by `distributed/commands_on_lists_test.rb` and `redis/commands_on_lists_test.rb`.

`distributed/commands_on_lists_test.rb` overrides 7 of these, so its port passes them as `overriddenTests` (the shape of `test/lint/hyper-log-log.ts`): `lmove`, `lmovem`, `lmovem_count_obo`, `lmovem_count_bulk`, `lmovem_exactly`, `lmovem_argument_errors`, `rpoplpush`.

Tests: `lmove`, `lmovem`, `lmovem_count_obo`, `lmovem_count_bulk`, `lmovem_exactly`, `lmovem_argument_errors`, `lpush`, `variadic_lpush`, `lpushx`, `rpush`, `variadic_rpush`, `rpushx`, `llen`, `lrange`, `ltrim`, `lindex`, `lset`, `lrem`, `lpop`, `lpop_count`, `rpop`, `rpop_count`, `linsert`, `rpoplpush`, `variadic_rpoplpush_expand`, `blmpop`, `lmpop`.

## Acceptance criteria

- [ ] `test/redis/commands-on-lists.test.ts` exists, and both including files run the module.
- [ ] Every test named above is ported under its Ruby name, with its assertions and its `target_version` / `omit_version` guards (`t.targetVersion`, `t.omitVersion`).
- [ ] A reply that differs from the gem is fixed in `packages/redis/lib` in the same PR, never by changing the assertion.
- [ ] No ported test skips against the `redis:8.12` server CI runs.
