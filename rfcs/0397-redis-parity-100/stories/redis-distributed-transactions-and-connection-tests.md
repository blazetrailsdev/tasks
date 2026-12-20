---
title: "redis: port Distributed transactions, connection and core tests"
status: ready
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages: ["redis"]
deps: ["redis-test-helper-harness"]
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Covers Distributed `multi`/`watch` (which must raise or pin to one node), node management (`add_node`, `node_for`) and connection lifecycle.

Measured on trails `origin/main` `cecb4e18b0` with `pnpm parity:test --package redis --missing` after a clean `pnpm build`.

- `vendor/redis/v6.1.1/test/distributed/transactions_test.rb` — 17 missing
- `vendor/redis/v6.1.1/test/distributed/distributed_test.rb` — 4 missing
- `vendor/redis/v6.1.1/test/distributed/connection_handling_test.rb` — 2 missing

## Acceptance criteria

- [ ] Port every Ruby test listed above into its convention TS file (`packages/redis/test/...`), keeping the Ruby names verbatim.
- [ ] Fix or port the source in `packages/redis/lib` wherever a ported test fails. Source and tests land in the same PR.
- [ ] Tests that cannot run on Node, or against the single `redis:7` CI service, get a `PERMANENT-SKIP` with a `docs/porting/runtime-facts.md` reason.
- [ ] `pnpm parity:test --package redis --missing` no longer lists these files.
