---
title: "redis: port 18 missing tests across 3 files"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 252
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`pnpm parity:test --package redis --missing --cached` on trails `3d2c9df2a7` reports these 18 Ruby tests with no TS counterpart.

- `redis/publish_subscribe_test.rb → redis/publish-subscribe.test.ts`
  - subscribe and unsubscribe
  - psubscribe and punsubscribe
  - pubsub with channels and numsub subcommnads
  - subscribe connection usable after raise
  - psubscribe connection usable after raise
  - subscribe within subscribe
  - other commands within a subscribe
  - subscribe without a block
  - unsubscribe without a subscribe
  - subscribe past a timeout
  - subscribe with timeout
  - psubscribe with timeout
  - unsubscribe from another thread
  - subscribe from another thread
  - subscribe delivers a message arriving in parts
- `redis/ractor_test.rb → redis/ractor.test.ts`
  - constants are shareable
  - commands in a non main ractor
- `redis/ractorize_test.rb → redis/ractorize.test.ts`
  - errors are translated in a non main ractor

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
