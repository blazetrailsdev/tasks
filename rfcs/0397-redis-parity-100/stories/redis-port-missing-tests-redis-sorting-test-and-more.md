---
title: "redis: port 17 missing tests across 3 files"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 238
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`pnpm parity:test --package redis --missing --cached` on trails `3d2c9df2a7` reports these 17 Ruby tests with no TS counterpart.

- `redis/sorting_test.rb → redis/sorting.test.ts`
  - sort
  - sort with an array of gets
  - sort with store
  - sort with an array of gets and with store
  - sort ro
  - sort ro with get
  - sort ro with an array of gets
  - sort ro with by
  - sort ro on missing key
  - sort ro has no store option
  - sort ro in pipeline
- `redis/ssl_test.rb → redis/ssl.test.ts`
  - connection to non ssl server
  - verified ssl connection
  - unverified ssl connection
  - verify certificates by default
  - ssl blocking
- `redis/thread_safety_test.rb → redis/thread-safety.test.ts`
  - thread safety

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
