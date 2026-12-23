---
title: "redis: port pipelining_commands tests"
status: in-progress
updated: 2026-12-23
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages: ["redis"]
deps: ["redis-test-helper-harness"]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11751
claim: "2026-12-23T12:45:02Z"
assignee: "redis-pipelining-commands-tests"
blocked-by: null
closed-reason: null
---

## Context

Covers `Redis#pipelined` and `Redis::Pipeline`/`Redis::Future` semantics: futures, nested pipelines, errors inside pipelines, `multi` inside pipelines.

Measured on trails `origin/main` `cecb4e18b0` with `pnpm parity:test --package redis --missing` after a clean `pnpm build`.

- `vendor/redis/v6.1.1/test/redis/pipelining_commands_test.rb` — 32 missing

The port is already written. The trails branch `redis-pipelining-commands-port` holds one commit with all 32 tests passing, plus the `Future` fixes in `packages/redis/lib/pipeline.ts`. It was left out of trails#11734 for size. Start from it: rebase it on main, check it, and open its PR.

## Acceptance criteria

- [ ] Port every Ruby test listed above into its convention TS file (`packages/redis/test/...`), keeping the Ruby names verbatim.
- [ ] Fix or port the source in `packages/redis/lib` wherever a ported test fails. Source and tests land in the same PR.
- [ ] Tests that cannot run on Node, or against the single `redis:7` CI service, get a `PERMANENT-SKIP` with a `docs/porting/runtime-facts.md` reason.
- [ ] `pnpm parity:test --package redis --missing` no longer lists these files.
