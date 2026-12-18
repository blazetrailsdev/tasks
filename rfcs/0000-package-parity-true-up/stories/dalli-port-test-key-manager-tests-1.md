---
title: "dalli: port 21 missing tests from test_key_manager.rb (part 1/2)"
status: draft
updated: 2026-12-18
rfc: "0000-package-parity-true-up"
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
closed-reason: null
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 21 Ruby tests with no TS counterpart.

- `test_key_manager.rb → test-key-manager.test.ts (part 1/2)`
  - uses Digest::MD5 as a default
  - uses the specified argument
  - raises an argument error
  - the namespace is nil
  - the namespace is the string
  - the namespace is the stringified symbol
  - the namespace is the proc
  - the evaluated namespace is the stringified symbol
  - evaluates the namespace proc every time we need it
  - uses colon as default separator
  - uses the specified separator
  - correctly strips the namespace with custom separator
  - uses the custom separator in namespace_regexp
  - uses the custom separator with dynamic namespace
  - accepts valid separators
  - rejects alphanumeric separators
  - rejects whitespace separators
  - rejects multi-character separators
  - rejects empty string separator
  - raises an error
  - raises an error

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
