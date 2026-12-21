---
title: "dalli: port 24 missing tests from protocol/test_response_processor.rb (part 1/3)"
status: closed
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 336
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Superseded by the RFC 0398 rewrite (2026-12-21): dalli stays a memjs wrapper, the wire layer is excluded from parity, and the gap is re-cut into feature stories measured on trails db4d4aa45b."
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 24 Ruby tests with no TS counterpart.

- `protocol/test_response_processor.rb → protocol/test-response-processor.test.ts (part 1/3)`
  - rejects them before reading
  - rejects a large declared value before reading its body
  - allows an explicitly raised response limit
  - rejects an unterminated header at the line limit
  - rejects a complete header beyond the line limit
  - raises rather than returning a nil value
  - returns the unmarshalled value
  - reads the flags when they are not the first returned flag
  - treats a missing flags token as flags 0 (raw mode)
  - raises ServerError on SERVER_ERROR
  - raises DalliError on any other response
  - returns nil by default
  - returns NOT_FOUND sentinel when cache_nils is true
  - returns true
  - returns [value, cas] tuple on success
  - returns [nil, 0] on EN response
  - returns true on HD response
  - returns nil on EN response
  - reads the CAS when it is the first flag
  - reads the CAS when other flags come first
  - returns 0 for an HD response without a CAS
  - raises ServerError on SERVER_ERROR
  - raises DalliError on an unexpected response
  - returns CAS value on HD response

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
