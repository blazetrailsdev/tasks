---
title: "dalli: port 24 missing tests from protocol/test_response_processor.rb (part 2/3)"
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

- `protocol/test_response_processor.rb → protocol/test-response-processor.test.ts (part 2/3)`
  - returns false on NS response
  - returns false on NF response
  - returns false on EX response (CAS mismatch)
  - returns true on HD response
  - returns false on NS response
  - returns false on EX (CAS mismatch)
  - raises DalliError on an unexpected response
  - returns true on HD response
  - returns false on NF response
  - parses VA response with numeric value
  - returns nil on NF response
  - returns false on NS response
  - returns false on EX response
  - parses stat key-value pairs
  - handles empty stats response
  - rejects a stream with more stats entries than the limit
  - returns version string
  - returns true on OK response
  - returns true on RESET response
  - reads and discards responses until MN
  - rejects more replies than requests
  - returns 0 when every delete succeeded (all responses suppressed)
  - counts NF misses
  - counts error responses as non-deletions, not just NF misses

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
