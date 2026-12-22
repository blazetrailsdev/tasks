---
title: "redis: port internals_test connection and retry tests"
status: in-progress
updated: 2026-12-22
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages: ["redis"]
deps: ["redis-test-helper-harness"]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11699
claim: "2026-12-22T04:24:31Z"
assignee: "redis-himport-tests"
blocked-by: null
closed-reason: null
---

## Context

The last 20 tests of `redis/internals_test.rb` start at `test_time` and end at `test_reconnect_on_readonly_errors`. They cover connect timeouts, missing sockets, retry/reconnect policy (`reconnect_attempts`, exponential backoff, `without_reconnect`, ECONNRESET, write errors), unix sockets, IPv4/IPv6, `client options` and `dup`.

Measured on trails `origin/main` `cecb4e18b0` with `pnpm parity:test --package redis --missing` after a clean `pnpm build`.

- `vendor/redis/v6.1.1/test/redis/internals_test.rb (`test_time`…`test_reconnect_on_readonly_errors`)` — 20 missing

## Acceptance criteria

- [ ] Port every Ruby test listed above into its convention TS file (`packages/redis/test/...`), keeping the Ruby names verbatim.
- [ ] Fix or port the source in `packages/redis/lib` wherever a ported test fails. Source and tests land in the same PR.
- [ ] Tests that cannot run on Node, or against the single `redis:7` CI service, get a `PERMANENT-SKIP` with a `docs/porting/runtime-facts.md` reason.
- [ ] `pnpm parity:test --package redis --missing` no longer lists these files.
