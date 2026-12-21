---
title: "dalli: port 17 missing tests across 2 files"
status: closed
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 238
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Superseded by the RFC 0398 rewrite (2026-12-21): dalli stays a memjs wrapper, the wire layer is excluded from parity, and the gap is re-cut into feature stories measured on trails db4d4aa45b."
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 17 Ruby tests with no TS counterpart.

- `integration/test_numeric_flag_injection.rb → integration/test-numeric-flag-injection.test.ts`
  - rejects an incr/decr default that would inject commands
  - rejects fetch_with_lock TTLs that would inject commands
  - still accepts Integer and decimal String defaults
  - keeps the connection usable after rejecting a value
- `integration/test_pipelined_delete.rb → integration/test-pipelined-delete.test.ts`
  - deletes multiple keys
  - handles empty array
  - handles non-existent keys
  - only deletes specified keys
  - handles Unicode and space keys
  - handles large batch
  - returns the number of keys that were deleted
  - does not count keys that were not found
  - retries on a transient (retryable) network error and returns the real count
  - raises Dalli::NetworkError on a terminal (non-retryable) network error
  - aggregates the number of keys deleted per server
  - does not count keys that were not found
  - does not count keys that fail to enqueue

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
