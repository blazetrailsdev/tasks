---
title: "redis: resolve fork, thread, ractor and ssl tests"
status: in-progress
updated: 2026-12-21
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages: ["redis"]
deps: ["redis-test-helper-harness"]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11661
claim: "2026-12-21T12:50:50Z"
assignee: "redis-distributed-clustering-sorting-blocking-tests"
blocked-by: null
closed-reason: null
---

## Context

These tests exercise Ruby runtime features (`fork`, threads, Ractors) or need a TLS-enabled server with the certs in `test/support/ssl`. Expect fork and Ractor to be `PERMANENT-SKIP`. Port thread_safety as concurrent use of one client. For ssl, either add a TLS port to the CI Redis service and port the tests, or skip with a documented reason.

Measured on trails `origin/main` `cecb4e18b0` with `pnpm parity:test --package redis --missing` after a clean `pnpm build`.

- `vendor/redis/v6.1.1/test/redis/fork_safety_test.rb` — 1 missing
- `vendor/redis/v6.1.1/test/redis/thread_safety_test.rb` — 1 missing
- `vendor/redis/v6.1.1/test/redis/ractor_test.rb` — 2 missing
- `vendor/redis/v6.1.1/test/redis/ractorize_test.rb` — 1 missing
- `vendor/redis/v6.1.1/test/redis/ssl_test.rb` — 5 missing

## Acceptance criteria

- [ ] Port every Ruby test listed above into its convention TS file (`packages/redis/test/...`), keeping the Ruby names verbatim.
- [ ] Fix or port the source in `packages/redis/lib` wherever a ported test fails. Source and tests land in the same PR.
- [ ] Tests that cannot run on Node, or against the single `redis:7` CI service, get a `PERMANENT-SKIP` with a `docs/porting/runtime-facts.md` reason.
- [ ] `pnpm parity:test --package redis --missing` no longer lists these files.
