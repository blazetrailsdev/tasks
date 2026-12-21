---
title: "dalli: port 21 missing tests from test_key_manager.rb (part 2/2)"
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

- `test_key_manager.rb → test-key-manager.test.ts (part 2/2)`
  - returns the key
  - returns the key
  - returns the truncated key
  - returns the truncated key
  - raises an error
  - raises an error
  - returns the key
  - returns the key
  - returns the truncated key
  - returns the truncated key
  - leaves keys that fit on the wire unchanged
  - truncates keys that are short enough in characters but too long once base64-encoded
  - raises rather than looping or returning an over-long key for a digest that is too long
  - gives different keys different truncated forms
  - returns the argument
  - returns the argument with the namespace prepended
  - returns the argument
  - returns the argument
  - strips the namespace
  - returns the argument
  - returns the argument

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
