---
title: "dalli: port 30 missing tests across 7 files"
status: closed
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 420
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Superseded by the RFC 0398 rewrite (2026-12-21): dalli stays a memjs wrapper, the wire layer is excluded from parity, and the gap is re-cut into feature stories measured on trails db4d4aa45b."
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 30 Ruby tests with no TS counterpart.

- `integration/test_operations.rb → integration/test-operations.test.ts`
  - returns the value and touches on a hit
  - returns nil on a miss
  - raises for a bad amount inside a quiet block without discarding earlier quiet writes
  - support the append and prepend operations
  - sets multiple key-value pairs
  - accepts a TTL parameter
  - handles empty hash gracefully
  - works with complex values
  - works with raw option
  - deletes multiple keys
  - handles empty array gracefully
  - handles non-existent keys gracefully
  - deletes only specified keys
- `test_ring.rb → test-ring.test.ts`
  - return the server when it's alive
  - return an alive server when at least one is alive
  - detect when a dead server is up again
- `test_compressor.rb → test-compressor.test.ts`
  - round-trips values while signals interrupt zlib
- `integration/test_raw_request.rb → integration/test-raw-request.test.ts`
  - returns raw bytes from get, get_cas, get_with_metadata and fetch
  - returns raw bytes from the multi-get methods on a single server
  - returns raw bytes from the multi-get methods across servers
  - round-trips through set and get
  - round-trips through set and get_multi
  - round-trips through set_multi and get_multi
- `integration/test_compressor.rb → integration/test-compressor.test.ts`
  - default to Dalli::Compressor
  - refuses to decompress a value past decompressed_max_bytes
  - support a custom compressor
- `benchmark_test.rb → benchmark.test.ts`
  - runs benchmarks
- `integration/test_authentication.rb → integration/test-authentication.test.ts`
  - warns when username is provided
  - warns when protocol: :binary option is provided
  - warns when credentials are embedded in memcached:// URI

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
