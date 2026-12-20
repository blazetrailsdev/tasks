---
title: "redis: port commands_on_arrays_test and commands_on_bless_test (needs Redis 8.12 in CI)"
status: in-progress
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11638
claim: "2026-12-20T21:19:21Z"
assignee: "redis-port-commands-on-arrays-and-bless-tests"
blocked-by: null
closed-reason: null
---

## Context

trails#11633 ported `Redis::Commands::Arrays` (`packages/redis/lib/commands/arrays.ts`) and `Redis::Commands::Bless` (`packages/redis/lib/commands/bless.ts`). Their Rails-named tests were not ported:

- `vendor/redis/v6.1.1/test/redis/commands_on_arrays_test.rb` and `vendor/redis/v6.1.1/test/lint/arrays.rb`
- `vendor/redis/v6.1.1/test/redis/commands_on_bless_test.rb` and `vendor/redis/v6.1.1/test/lint/bless.rb`

These tests need the Redis 8.12 `AR*` and `BLESS` server commands. The CI Redis service in `.github/workflows/ci.yml` runs `redis:7`. Until now, `packages/redis/test/redis/commands.trails.test.ts` has covered these commands only through command-shape and reply-coercion checks.

## Acceptance criteria

- [ ] Give the CI Redis lane a server version that has `AR*` and `BLESS`.
- [ ] Port both test files with the Ruby test names verbatim, as `commands-on-arrays.test.ts` and `commands-on-bless.test.ts`.
