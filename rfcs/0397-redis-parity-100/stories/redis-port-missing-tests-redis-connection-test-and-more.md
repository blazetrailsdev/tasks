---
title: "redis: port 22 missing tests across 5 files"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 308
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`pnpm parity:test --package redis --missing --cached` on trails `3d2c9df2a7` reports these 22 Ruby tests with no TS counterpart.

- `redis/connection_test.rb → redis/connection.test.ts`
  - provides a meaningful inspect
  - connection with user and password
  - connection with default user and password
  - connection information
  - default id with host and port
  - default id with host and port and ssl
  - default id with host and port and explicit scheme
  - default id with path
  - default id with path and explicit scheme
  - override id
  - id inside multi
- `redis/digest_consistency_test.rb → redis/digest-consistency.test.ts`
  - local and server digests agree
  - set ifdeq with a locally computed digest
  - set ifdeq with a stale locally computed digest
  - set ifdne with a locally computed digest
  - set ifdne with the current locally computed digest
  - delex ifdeq with a locally computed digest
  - delex ifdeq with a stale locally computed digest
  - lock extend and release with a locally computed digest
- `redis/encoding_test.rb → redis/encoding.test.ts`
  - returns properly encoded strings
- `redis/fork_safety_test.rb → redis/fork-safety.test.ts`
  - fork safety
- `redis/helper_test.rb → redis/helper.test.ts`
  - version comparison

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
