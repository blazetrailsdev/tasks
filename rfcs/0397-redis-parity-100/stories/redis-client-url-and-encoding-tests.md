---
title: "redis: port client, url_param, encoding and unknown-commands tests"
status: in-progress
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages: ["redis"]
deps: ["redis-test-helper-harness"]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11643
claim: "2026-12-20T23:20:49Z"
assignee: "redis-api-distributed-bitmaps-geo-arrays-bless"
blocked-by: null
closed-reason: null
---

## Context

Covers client construction and option and URL parsing, plus small leftovers.

Measured on trails `origin/main` `cecb4e18b0` with `pnpm parity:test --package redis --missing` after a clean `pnpm build`.

- `vendor/redis/v6.1.1/test/redis/client_test.rb` — 8 missing
- `vendor/redis/v6.1.1/test/redis/url_param_test.rb` — 12 missing
- `vendor/redis/v6.1.1/test/redis/encoding_test.rb` — 1 missing
- `vendor/redis/v6.1.1/test/redis/unknown_commands_test.rb` — 1 missing

## Acceptance criteria

- [ ] Port every Ruby test listed above into its convention TS file (`packages/redis/test/...`), keeping the Ruby names verbatim.
- [ ] Fix or port the source in `packages/redis/lib` wherever a ported test fails. Source and tests land in the same PR.
- [ ] Tests that cannot run on Node, or against the single `redis:7` CI service, get a `PERMANENT-SKIP` with a `docs/porting/runtime-facts.md` reason.
- [ ] `pnpm parity:test --package redis --missing` no longer lists these files.
