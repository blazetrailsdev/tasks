---
title: "omniauth: port 21 missing tests across 2 files"
status: done
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: omniauth-tests
packages:
  - "omniauth"
deps: []
deps-rfc: []
est-loc: 294
priority: null
pr: trails#11626
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package omniauth --missing --cached` on trails `3d2c9df2a7` reports these 21 Ruby tests with no TS counterpart.

- `omniauth/test/strategy_macros_spec.rb → test/strategy-macros.test.ts`
  - defines an example that passes when the auth hash is a Hash
  - defines an example that passes when the auth hash is a Hash subclass
  - defines an example that fails when the auth hash is missing
  - defines an example that fails when the auth hash is not a Hash
  - defines an example that passes when the value matches
  - compares the value with ==
  - defines an example that fails when the value differs
  - reads the value with a String key
  - treats a missing key as nil
  - treats a missing auth hash as nil
  - defines an example that fails when the auth hash is missing and a value is expected
- `omniauth/test/strategy_test_case_spec.rb → test/strategy-test-case.test.ts`
  - must be defined by the including spec
  - is nil by default
  - responds with true when the strategy set an auth hash
  - responds with false when the strategy did not set an auth hash
  - builds the app with Rack alone
  - responds with the app_response
  - passes them to the strategy
  - keeps the session between requests
  - returns the session of the last request
  - returns nil

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package omniauth --missing` no longer lists any of them.
