---
title: "dalli: port 30 missing tests from protocol/test_request_formatter.rb (part 3/5)"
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

- `protocol/test_request_formatter.rb → protocol/test-request-formatter.test.ts (part 3/5)`
  - appends routing tokens after quiet
  - returns the default
  - applies the flags to every key in the batch
  - emits exactly one T token per key
  - raises when given a TTL without the stale flag
  - applies routing tokens once, to every key in the batch
  - returns the expected string with the default N flag when passed non-nil key, delta, and initial
  - excludes the J and N flags when initial is nil and ttl is not set
  - omits the D flag is delta is nil
  - uses ttl for the N flag when ttl passed explicitly along with an initial value
  - incorporates CAS when passed cas
  - excludes CAS when CAS is set to 0
  - raises on a CAS that is not an unsigned 64-bit integer
  - includes the N flag when ttl passed explicitly with a nil initial value
  - raises on a delta or initial value that is not an unsigned 64-bit integer
  - accepts a delta or initial value given as a String of decimal digits, up to 2\*\*64 - 1
  - swaps from MI to MD when the incr value is explicitly false
  - includes the quiet flag when specified
  - sets the base64 mode if needed
  - returns the expected string
  - returns the expected string
  - returns the expected string with no arguments
  - returns the expected string with nil argument
  - returns the expected string with empty string argument
  - accepts items argument
  - accepts slabs argument
  - accepts settings argument
  - accepts reset argument
  - raises ArgumentError for invalid arguments
  - raises ArgumentError for injection attempts

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
