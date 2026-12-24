---
title: "redis: port Lint::ValueTypes and the rest of Lint::BlockingCommands"
status: in-progress
updated: 2026-12-24
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages: ["redis"]
deps: []
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11821
claim: "2026-12-24T20:44:33Z"
assignee: "redis-commands-reject-unknown-keywords"
blocked-by: null
closed-reason: null
---

## Context

`packages/redis/test/redis/commands-on-value-types.test.ts` and `packages/redis/test/distributed/commands-on-value-types.test.ts` hold only the tests their Ruby files define. Both Ruby classes also `include Lint::ValueTypes` (`vendor/redis/v6.1.1/test/lint/value_types.rb`), which has no TS counterpart.

`packages/redis/test/lint/blocking-commands.ts` carries every mock of `Lint::BlockingCommands#build_mock_commands`, but only the `blmovem` and `bzmove` tests of `vendor/redis/v6.1.1/test/lint/blocking_commands.rb`. Missing: `blmove`, `blpop`, `brpop`, `brpoplpush`, `bzpopmin` and `bzpopmax`, with their timeout and socket-timeout tests.

`parity:test` does not list tests that come from a `Lint::*` mixin. `Lint::Hashes`, `Lint::Sets` and `Lint::SortedSets` belong to `redis-hash-set-and-sorted-set-gem-tests`.

## Acceptance criteria

- `packages/redis/test/lint/value-types.ts` ports every test of `Lint::ValueTypes` and is called by both includers.
- `packages/redis/test/lint/blocking-commands.ts` ports the rest of `Lint::BlockingCommands`, with the gem's `target_version` guards.
- Any reply that differs from the gem's is fixed in `packages/redis/lib/commands/`.
