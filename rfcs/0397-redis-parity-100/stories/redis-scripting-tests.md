---
title: "redis: port scripting tests"
status: in-progress
updated: 2026-12-23
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages: ["redis"]
deps: ["redis-test-helper-harness"]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11751
claim: "2026-12-23T12:45:02Z"
assignee: "redis-pipelining-commands-tests"
blocked-by: null
closed-reason: null
---

## Context

Covers `eval`/`evalsha`/`script` subcommands. `function` (FUNCTION) is owned by `redis-server-and-function-commands` (0373); a test that needs it waits on that story.

Measured on trails `origin/main` `cecb4e18b0` with `pnpm parity:test --package redis --missing` after a clean `pnpm build`.

- `vendor/redis/v6.1.1/test/redis/scripting_test.rb` — 21 missing

The port is already written and passes on RESP2 and RESP3 with no source change. It was left out of trails#11741 only for size. Take it from there: `git fetch origin pull/11741/head && git show be95c5ae2c:packages/redis/test/redis/scripting.test.ts`.

## Acceptance criteria

- [ ] Port every Ruby test listed above into its convention TS file (`packages/redis/test/...`), keeping the Ruby names verbatim.
- [ ] Fix or port the source in `packages/redis/lib` wherever a ported test fails. Source and tests land in the same PR.
- [ ] Tests that cannot run on Node, or against the single `redis:7` CI service, get a `PERMANENT-SKIP` with a `docs/porting/runtime-facts.md` reason.
- [ ] `pnpm parity:test --package redis --missing` no longer lists these files.
