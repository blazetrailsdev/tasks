---
title: "dalli: port 16 missing tests from test_strict_warnings.rb"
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

- `test_strict_warnings.rb → test-strict-warnings.test.ts`
  - ignores an interpreter warning originating in a gem
  - raises for an interpreter warning originating in lib/
  - raises for an interpreter warning originating in test/
  - raises for a Kernel#warn call from Dalli code
  - skips RubyGems Kernel#warn shim frames
  - skips interpreter-internal frames
  - skips frames from the hook itself
  - does not skip ordinary caller frames
  - attributes through a shim frame to the real caller
  - passes through intentional deprecation warnings
  - recognizes a relative path under test/ as ours
  - recognizes a relative path under lib/ as ours
  - recognizes an absolute path under lib/ as ours
  - does not claim a relative path outside the repository
  - does not claim a gem path
  - does not treat a path merely containing the repo name as ours

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
