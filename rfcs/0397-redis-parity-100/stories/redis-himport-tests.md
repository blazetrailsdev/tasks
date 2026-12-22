---
title: "redis: port himport tests (Redis and Distributed)"
status: in-progress
updated: 2026-12-22
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages: ["redis"]
deps: ["redis-test-helper-harness"]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11699
claim: "2026-12-22T04:24:31Z"
assignee: "redis-himport-tests"
blocked-by: null
closed-reason: null
---

## Context

Covers `himport` on a single client and across `Redis::Distributed`.

Measured on trails `origin/main` `cecb4e18b0` with `pnpm parity:test --package redis --missing` after a clean `pnpm build`.

- `vendor/redis/v6.1.1/test/redis/himport_test.rb` — 13 missing
- `vendor/redis/v6.1.1/test/distributed/himport_test.rb` — 11 missing

## Acceptance criteria

- [ ] Port every Ruby test listed above into its convention TS file (`packages/redis/test/...`), keeping the Ruby names verbatim.
- [ ] Fix or port the source in `packages/redis/lib` wherever a ported test fails. Source and tests land in the same PR.
- [ ] Tests that cannot run on Node, or against the single `redis:7` CI service, get a `PERMANENT-SKIP` with a `docs/porting/runtime-facts.md` reason.
- [ ] `pnpm parity:test --package redis --missing` no longer lists these files.
