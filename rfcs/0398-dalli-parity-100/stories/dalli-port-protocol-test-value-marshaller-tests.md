---
title: "dalli: port 27 missing tests from protocol/test_value_marshaller.rb"
status: closed
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 378
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Superseded by the RFC 0398 rewrite (2026-12-21): dalli stays a memjs wrapper, the wire layer is excluded from parity, and the gap is re-cut into feature stories measured on trails db4d4aa45b."
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 27 Ruby tests with no TS counterpart.

- `protocol/test_value_marshaller.rb → protocol/test-value-marshaller.test.ts`
  - sets value_max_bytes to 1MB by default
  - sets value_max_bytes to the user specified value
  - converts it to an Integer
  - enforces the limit when storing
  - return the expected value and flags
  - return the expected value and flags
  - returns the value uncompressed
  - return the expected value and flags
  - raises an error with the expected message
  - return the expected value and flags
  - return the expected value and flags
  - raises an error with the expected message
  - returns the value uncompressed
  - return the expected value and flags
  - raises an error with the expected message
  - return the expected value and flags
  - raises an error with the expected message
  - return the expected value and flags
  - uses the measured worst-case memcached item overhead
  - accepts the largest value whose item fits
  - rejects a value one byte larger
  - counts a longer key against the limit
  - converts a String value_max_bytes in StringMarshaller
  - retrieves the value when the flags indicate the value is both compressed and serialized
  - retrieves the value when the flags indicate the value is just compressed
  - retrieves the value when the flags indicate the value is just serialized
  - retrieves the value when the flags indicate the value is neither compressed nor serialized

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
