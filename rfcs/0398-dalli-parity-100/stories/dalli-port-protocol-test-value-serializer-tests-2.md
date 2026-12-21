---
title: "dalli: port 16 missing tests from protocol/test_value_serializer.rb (part 2/2)"
status: closed
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 224
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Superseded by the RFC 0398 rewrite (2026-12-21): dalli stays a memjs wrapper, the wire layer is excluded from parity, and the gap is re-cut into feature stories measured on trails db4d4aa45b."
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 16 Ruby tests with no TS counterpart.

- `protocol/test_value_serializer.rb → protocol/test-value-serializer.test.ts (part 2/2)`
  - should return the value without deserializing
  - should deserialize the value
  - raises UnmarshalError on uninitialized constant
  - raises UnmarshalError on uninitialized constant
  - raises UnmarshalError on uninitialized constant
  - raises UnmarshalError on uninitialized constant
  - raises UnmarshalError on uninitialized constant
  - raises UnmarshalError on uninitialized constant
  - raises UnmarshalError on uninitialized constant
  - properly deserializes the serialized value
  - raises UnmarshalError for non-serialized data
  - is disabled by default
  - bypasses the serializer for UTF-8 strings when enabled
  - bypasses the serializer for binary strings when enabled
  - per-request true overrides client-level false
  - per-request false overrides client-level true

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
