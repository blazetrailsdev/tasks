---
title: "redis: port sorting, blocking, value_types and sorted_sets tests"
status: done
updated: 2026-12-24
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages: ["redis"]
deps: ["redis-test-helper-harness"]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11785
claim: "2026-12-24T03:16:08Z"
assignee: "redis-sorting-blocking-value-types-tests"
blocked-by: null
closed-reason: null
---

## Context

These are file-specific tests beyond the `Lint::*` mixins. The `lmovem`/`blmovem`/`zmove`/`bzmove` tests depend on `redis-multi-element-move-commands` (0373) and wait for it.

Measured on trails `origin/main` `cecb4e18b0` with `pnpm parity:test --package redis --missing` after a clean `pnpm build`.

- `vendor/redis/v6.1.1/test/redis/sorting_test.rb` — 11 missing
- `vendor/redis/v6.1.1/test/redis/blocking_commands_test.rb` — 10 missing
- `vendor/redis/v6.1.1/test/redis/commands_on_value_types_test.rb` — 11 missing
- `vendor/redis/v6.1.1/test/redis/commands_on_sorted_sets_test.rb` — 4 missing

## Acceptance criteria

- [ ] Port every Ruby test listed above into its convention TS file (`packages/redis/test/...`), keeping the Ruby names verbatim.
- [ ] Fix or port the source in `packages/redis/lib` wherever a ported test fails. Source and tests land in the same PR.
- [ ] Tests that cannot run on Node, or against the single `redis:7` CI service, get a `PERMANENT-SKIP` with a `docs/porting/runtime-facts.md` reason.
- [ ] `pnpm parity:test --package redis --missing` no longer lists these files.
