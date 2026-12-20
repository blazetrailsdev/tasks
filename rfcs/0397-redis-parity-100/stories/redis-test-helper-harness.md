---
title: "redis: port the redis-rb test helper (redis_mock, version gates, Distributed helper)"
status: in-progress
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages: ["redis"]
deps: []
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11638
claim: "2026-12-20T21:19:21Z"
assignee: "redis-port-commands-on-arrays-and-bless-tests"
blocked-by: null
closed-reason: null
---

## Context

Only 115 of redis-rb's 790 tests are ported. `packages/redis/test/helper.ts` (17 lines) offers only `newClient`/`newDistributed`. Most remaining Ruby files depend on `vendor/redis/v6.1.1/test/helper.rb` (`Helper::Generic`, `Helper::Client`, `Helper::Distributed`) and on `test/support/redis_mock.rb`. Every other story in this RFC that ports tests depends on this one.

Today `packages/redis/test/redis/fake-server.trails.test.ts` has an inline scripted server. It is not a port of `RedisMock`.

Measured on trails `origin/main` `cecb4e18b0` with `pnpm parity:test --package redis --missing` after a clean `pnpm build`.

- `vendor/redis/v6.1.1/test/redis/helper_test.rb` — 1 missing

## Acceptance criteria

- [ ] Port `test/support/redis_mock.rb` to `packages/redis/test/support/redis-mock.ts` (`redisMock`, `redisMockWithHandler`). Make `fake-server.trails.test.ts` use it.
- [ ] Port `Helper::Generic` to `packages/redis/test/helper.ts`: setup/teardown that flushes the test DB, `version`/`targetVersion`/`omitVersion`, `withDb`, `withAcl`, `withDefaultUserPassword`, `requireModule`, `assertInRange`. Also port the `Helper::Client` / `Helper::Distributed` client factories.
- [ ] Port every Ruby test listed above into its convention TS file (`packages/redis/test/...`), keeping the Ruby names verbatim.
- [ ] Fix or port the source in `packages/redis/lib` wherever a ported test fails. Source and tests land in the same PR.
- [ ] Tests that cannot run on Node, or against the single `redis:7` CI service, get a `PERMANENT-SKIP` with a `docs/porting/runtime-facts.md` reason.
- [ ] `pnpm parity:test --package redis --missing` no longer lists these files.
