---
title: "calls-gate-counts-filter-sites-for-select-and-reject"
status: draft
updated: 2026-12-27
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`parity:api:calls` compares call names as a set, so two Ruby calls that share one JS spelling can report a false missing call.

- `suppressedCallClaims` (`packages/parity/lib/api-compare/compare.ts:1070`) gives a TS name to a Ruby call the ported-with-args gate skips. `significantMissingCalls` (`:1120`) then removes that name for every other Ruby call in the body.
- `Redis::Commands::Search::AggregateRequest#to_redis_args` calls `@steps.select` and `@steps.reject` (`vendor/redis/v6.1.1/lib/redis/commands/modules/search/aggregation.rb:149`, `:155`). The port has one `filter` for each (`packages/redis/lib/commands/modules/search/aggregation.ts`, `toRedisArgs`). redis ports a `select` command that takes an argument, so `select` is checked and `reject` is not. `reject` claims `filter`, and `select` is reported missing.
- `toRedisArgs` carries `@missingRailsCall select — CONVERGEABLE calls-gate-counts-filter-sites-for-select-and-reject` for it.

## Acceptance criteria

- [ ] A claimed TS name is still credited to another Ruby call when the TS body calls it at least as many times as the Ruby calls that map to it.
- [ ] A body with one `filter` for a Ruby `select` and a Ruby `reject` still reports the missing call, with a test in `packages/parity/test/api-compare/compare.test.ts`.
- [ ] The receipt on `AggregateRequest#toRedisArgs` is gone and `pnpm parity:api:calls` passes.
