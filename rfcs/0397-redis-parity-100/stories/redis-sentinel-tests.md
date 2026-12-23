---
title: "redis: port sentinel tests"
status: in-progress
updated: 2026-12-23
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages: ["redis"]
deps: ["redis-test-helper-harness"]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11741
claim: "2026-12-23T02:44:33Z"
assignee: "redis-scripting-tests"
blocked-by: null
closed-reason: null
---

## Context

These tests need a Sentinel topology (`test/support/sentinel-config`) and sentinel support in the client (`Helper::Sentinel`, the `sentinels:`/`role:` options). The CI lane has a single `redis:7`. Decide between adding a sentinel compose to the lane and porting, or skipping with a documented reason. Sentinel client support may depend on `port-redis-client-and-rebase-redis-on-it` (the redis-client gem port RFC).

Measured on trails `origin/main` `cecb4e18b0` with `pnpm parity:test --package redis --missing` after a clean `pnpm build`.

- `vendor/redis/v6.1.1/test/sentinel/sentinel_test.rb` — 18 missing
- `vendor/redis/v6.1.1/test/sentinel/sentinel_command_test.rb` — 7 missing

## Acceptance criteria

- [ ] Port every Ruby test listed above into its convention TS file (`packages/redis/test/...`), keeping the Ruby names verbatim.
- [ ] Fix or port the source in `packages/redis/lib` wherever a ported test fails. Source and tests land in the same PR.
- [ ] Tests that cannot run on Node, or against the single `redis:7` CI service, get a `PERMANENT-SKIP` with a `docs/porting/runtime-facts.md` reason.
- [ ] `pnpm parity:test --package redis --missing` no longer lists these files.
