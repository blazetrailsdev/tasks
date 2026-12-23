---
title: "redis: extract Lint::HyperLogLog into test/lint/hyper-log-log.ts"
status: in-progress
updated: 2026-12-23
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11751
claim: "2026-12-23T12:45:02Z"
assignee: "redis-pipelining-commands-tests"
blocked-by: null
closed-reason: null
---

## Context

`vendor/redis/v6.1.1/test/lint/hyper_log_log.rb` defines `Lint::HyperLogLog`, a shared module. Two test classes include it: `test/redis/commands_on_hyper_log_log_test.rb` and `test/distributed/commands_on_hyper_log_log_test.rb`. The distributed class overrides `test_pfmerge` as `assert_raises(CannotDistribute) { super }`.

trails has no `packages/redis/test/lint/hyper-log-log.ts`. The lint tests are written inline in `packages/redis/test/redis/commands-on-hyper-log-log.test.ts`. As a result, `pnpm parity:test --package redis` reports `pfmerge` as misplaced, and the distributed file (trails#11643) does not run the shared lint tests.

The converged shape mirrors `test/lint/arrays.ts` and `test/lint/bless.ts`. Add `export function HyperLogLog(t: Generic)` holding the lint tests. Both test files call it, and the distributed file overrides `pfmerge`.

## Acceptance criteria

- [ ] `packages/redis/test/lint/hyper-log-log.ts` mirrors `test/lint/hyper_log_log.rb` test by test.
- [ ] `redis/commands-on-hyper-log-log.test.ts` and `distributed/commands-on-hyper-log-log.test.ts` include it, as their Ruby counterparts do.
- [ ] `pnpm parity:test --package redis` reports no misplaced HyperLogLog test.
