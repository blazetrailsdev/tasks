---
title: "dalli: port 20 missing tests from protocol/test_value_compressor.rb (part 2/2)"
status: ready
updated: 2026-12-18
rfc: "0396-package-parity-true-up"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 280
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 20 Ruby tests with no TS counterpart.

- `protocol/test_value_compressor.rb → protocol/test-value-compressor.test.ts (part 2/2)`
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
  - does not compress a value above the compression_min_size
  - does not compress even when compress is explicitly true
  - still compresses when raw is false
  - defaults to 128 MiB
  - rejects values that decompress past the configured limit
  - can be disabled with nil
  - still calls a custom compressor that only defines decompress(data)
  - should return the value without decompressing
  - should decompress the value
  - translates that into a UnmarshalError

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
