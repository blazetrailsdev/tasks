---
title: "redis: port Distributed strings, lists, value_types, hashes and hll tests"
status: done
updated: 2026-12-21
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages: ["redis"]
deps: ["redis-test-helper-harness"]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11672
claim: "2026-12-21T15:51:43Z"
assignee: "redis-distributed-sets-and-sorted-sets-tests"
blocked-by: null
closed-reason: null
---

## Context

The hll item is a misplaced test (`Move`) to relocate into `distributed/commands-on-hyper-log-log.test.ts`.

Measured on trails `origin/main` `cecb4e18b0` with `pnpm parity:test --package redis --missing` after a clean `pnpm build`.

- `vendor/redis/v6.1.1/test/distributed/commands_on_strings_test.rb` — 10 missing
- `vendor/redis/v6.1.1/test/distributed/commands_on_lists_test.rb` — 9 missing
- `vendor/redis/v6.1.1/test/distributed/commands_on_value_types_test.rb` — 11 missing
- `vendor/redis/v6.1.1/test/distributed/commands_on_hashes_test.rb` — 1 missing
- `vendor/redis/v6.1.1/test/distributed/commands_on_hyper_log_log_test.rb` — 1 missing

## Acceptance criteria

- [ ] Port every Ruby test listed above into its convention TS file (`packages/redis/test/...`), keeping the Ruby names verbatim.
- [ ] Fix or port the source in `packages/redis/lib` wherever a ported test fails. Source and tests land in the same PR.
- [ ] Tests that cannot run on Node, or against the single `redis:7` CI service, get a `PERMANENT-SKIP` with a `docs/porting/runtime-facts.md` reason.
- [ ] `pnpm parity:test --package redis --missing` no longer lists these files.
