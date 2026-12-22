---
title: "redis: port internals_test RESP2 fallback and core tests"
status: in-progress
updated: 2026-12-22
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages: ["redis"]
deps: ["redis-test-helper-harness"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11711
claim: "2026-12-22T15:44:48Z"
assignee: "redis-blmovem-port"
blocked-by: null
closed-reason: null
---

## Context

The first 13 tests of `redis/internals_test.rb` cover the RESP2 fallback when `HELLO` is unsupported, and core behaviour: large payloads, recovering from failed commands, protocol errors, `connected?`, timeouts. The fallback needs `redis_mock`. Tests: falls back to resp2 when hello is unsupported, warns once when falling back to resp2, pipelined falls back…, inherit socket is preserved after resp2 fallback, subscribe falls back…, send blocking command translates redis client errors, without reconnect falls back…, keeps resp3 when hello succeeds, large payload, recovers from failed commands, raises on protocol errors, redis connected?, timeout.

Measured on trails `origin/main` `cecb4e18b0` with `pnpm parity:test --package redis --missing` after a clean `pnpm build`.

- `vendor/redis/v6.1.1/test/redis/internals_test.rb (tests 1–13 by file order)` — 13 missing

## Acceptance criteria

- [ ] Port every Ruby test listed above into its convention TS file (`packages/redis/test/...`), keeping the Ruby names verbatim.
- [ ] Fix or port the source in `packages/redis/lib` wherever a ported test fails. Source and tests land in the same PR.
- [ ] Tests that cannot run on Node, or against the single `redis:7` CI service, get a `PERMANENT-SKIP` with a `docs/porting/runtime-facts.md` reason.
- [ ] `pnpm parity:test --package redis --missing` no longer lists these files.
