---
title: "dalli: port 27 missing tests across 3 files"
status: in-progress
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 378
priority: null
pr: trails#11663
claim: "2026-12-21T13:21:00Z"
assignee: "dalli-port-missing-tests-integration-test-cas-and-more"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 27 Ruby tests with no TS counterpart.

- `integration/test_cas.rb → integration/test-cas.test.ts`
  - returns the value and a CAS
  - allows "Not found" as value
  - returns [nil, 0] on a miss
  - yields the value and a CAS to the block
  - allows "Not found" as value
  - yields [nil, 0] to the block on a miss
  - supports multi-get with CAS
  - supports replace-with-CAS operation
  - supports delete with CAS
  - handles CAS round-trip operations
  - raises from set_cas, replace_cas and delete_cas and leaves the item unchanged
  - raises inside a quiet block without discarding earlier quiet writes
  - accepts a CAS given as a String of decimal digits
  - raises on a delay that is not a non-negative integer and flushes nothing
  - does not call the block when the key has no existing value
  - calls the block and sets a new value when the key has an existing value
  - calls the block and sets a new value when the key has the value 'Not found'
  - does not call the block when the key holds a stored nil and cache_nils is false
  - calls the block when the key holds a stored nil and cache_nils is true
  - does not call the block on a miss when cache_nils is true
  - calls the block and sets a new value when the key has no existing value
  - calls the block and sets a new value when the key has an existing value
  - calls the block and sets a new value when the key has the value 'Not found'
  - does not overwrite a value created by another writer when the key has no existing value
  - calls the block with nil when the key holds a stored nil and cache_nils is true
- `integration/test_concurrency.rb → integration/test-concurrency.test.ts`
  - supports multithreaded access
- `integration/test_connection_pool.rb → integration/test-connection-pool.test.ts`
  - can masquerade as a connection pool using the with method

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
