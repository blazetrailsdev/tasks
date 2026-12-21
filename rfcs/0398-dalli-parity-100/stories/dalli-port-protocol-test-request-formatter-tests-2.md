---
title: "dalli: port 30 missing tests from protocol/test_request_formatter.rb (part 2/5)"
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

- `protocol/test_request_formatter.rb → protocol/test-request-formatter.test.ts (part 2/5)`
  - supports the replace mode
  - passes a TTL if one is provided
  - omits the CAS flag on append
  - omits the CAS flag on prepend
  - passes a CAS if one is provided
  - excludes CAS if set to 0
  - raises on a CAS that is not an unsigned 64-bit integer
  - accepts a CAS given as a String of decimal digits or the largest 64-bit value
  - sets the quiet mode if configured, skipping the cas-return flag
  - retains the cas-return flag when not in quiet mode
  - sets the base64 mode if required
  - returns the default when just passed keys and values
  - writes UTF-8, binary and UTF-16 values as their bytes
  - stays binary with a non-ASCII routing token and binary values
  - incorporates TTL when passed
  - applies routing tokens once, to every entry
  - returns the default when just passed key
  - incorporates CAS when passed cas
  - sets the q flag when passed quiet
  - excludes CAS when set to 0
  - sets the I flag when marking stale
  - sets the x flag when dropping the value
  - emits the TTL after the I flag
  - combines the tombstone flags with CAS and quiet
  - raises when given a TTL without the stale flag
  - emits exactly one T token
  - raises on a CAS that is not an unsigned 64-bit integer
  - sets the base64 mode if needed
  - sets the I flag when stale is true
  - combines I flag with other options

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
