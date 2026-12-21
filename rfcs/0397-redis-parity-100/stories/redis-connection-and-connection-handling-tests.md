---
title: "redis: port connection and connection_handling tests"
status: in-progress
updated: 2026-12-21
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages: ["redis"]
deps: ["redis-test-helper-harness"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11654
claim: "2026-12-21T04:20:50Z"
assignee: "redis-commands-on-geo-tests"
blocked-by: null
closed-reason: null
---

## Context

Covers `CONNECTION`/`CLIENT` commands and the connection lifecycle (`select`, `quit`, `close`, `ping`, `echo`, `with_reconnect`, …).

Measured on trails `origin/main` `cecb4e18b0` with `pnpm parity:test --package redis --missing` after a clean `pnpm build`.

- `vendor/redis/v6.1.1/test/redis/connection_test.rb` — 11 missing
- `vendor/redis/v6.1.1/test/redis/connection_handling_test.rb` — 14 missing

## Acceptance criteria

- [ ] Port every Ruby test listed above into its convention TS file (`packages/redis/test/...`), keeping the Ruby names verbatim.
- [ ] Fix or port the source in `packages/redis/lib` wherever a ported test fails. Source and tests land in the same PR.
- [ ] Tests that cannot run on Node, or against the single `redis:7` CI service, get a `PERMANENT-SKIP` with a `docs/porting/runtime-facts.md` reason.
- [ ] `pnpm parity:test --package redis --missing` no longer lists these files.
