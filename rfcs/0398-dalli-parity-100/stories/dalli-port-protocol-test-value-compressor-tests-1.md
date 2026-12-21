---
title: "dalli: port 21 missing tests from protocol/test_value_compressor.rb (part 1/2)"
status: closed
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 294
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Superseded by the RFC 0398 rewrite (2026-12-21): dalli stays a memjs wrapper, the wire layer is excluded from parity, and the gap is re-cut into feature stories measured on trails db4d4aa45b."
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 21 Ruby tests with no TS counterpart.

- `protocol/test_value_compressor.rb → protocol/test-value-compressor.test.ts (part 1/2)`
  - defaults to true
  - is true
  - is false
  - defaults to Dalli::Compressor
  - uses the explicit option
  - defaults to 4 KB
  - uses the explicit option
  - does not compress the argument
  - does not compress the argument
  - does not compress the argument
  - does not compress the argument
  - does not compress the argument
  - does not compress the argument
  - compresses the argument
  - compresses the argument
  - does not compress the argument
  - does not compress the argument
  - compresses the argument
  - does not compress the argument
  - does not compress the argument
  - does not compress the argument

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
