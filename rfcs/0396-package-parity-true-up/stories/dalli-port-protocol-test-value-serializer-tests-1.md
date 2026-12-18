---
title: "dalli: port 16 missing tests from protocol/test_value_serializer.rb (part 1/2)"
status: ready
updated: 2026-12-18
rfc: "0396-package-parity-true-up"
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
closed-reason: null
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 16 Ruby tests with no TS counterpart.

- `protocol/test_value_serializer.rb → protocol/test-value-serializer.test.ts (part 1/2)`
  - logs a warning when using default Marshal serializer
  - only logs the warning once per process
  - does not log warning when custom serializer is specified
  - does not log warning when silence_marshal_warning is true
  - defaults to Marshal
  - uses the explicit option
  - serializes the value
  - serializes the value
  - serializes the value
  - returns the string without serialization
  - raises MarshalError
  - raises MarshalError
  - raises MarshalError
  - reraises the Timeout::Error
  - translates that into a MarshalError
  - translates that into a MarshalError

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
