---
title: "dalli: port 23 missing tests from protocol/test_key_regularizer.rb"
status: closed
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 322
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Superseded by the RFC 0398 rewrite (2026-12-21): dalli stays a memjs wrapper, the wire layer is excluded from parity, and the gap is re-cut into feature stories measured on trails db4d4aa45b."
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 23 Ruby tests with no TS counterpart.

- `protocol/test_key_regularizer.rb → protocol/test-key-regularizer.test.ts`
  - flags exactly the ASCII bytes that are control characters or whitespace
  - returns false for simple ASCII keys
  - returns false for ASCII keys with special characters
  - returns true for keys with spaces
  - returns true for keys with tabs
  - returns true for keys with newlines
  - returns true for non-ASCII keys (Unicode)
  - returns true for emoji keys
  - handles empty keys
  - returns true for keys with embedded NUL bytes
  - returns true for keys with a non-NUL control byte (e.g. ESC)
  - returns true for keys containing DEL (0x7F)
  - returns true for every C0 control byte and DEL
  - returns the key encoded in base64 with no padding for simple ASCII keys
  - decodes base64 key
  - forces UTF-8 encoding on decoded keys
  - handles emoji keys
  - raises DalliError for a key that is not valid base64
  - encode then decode returns original key with whitespace
  - encode then decode returns original Unicode key
  - encode then decode returns original mixed content key
  - encode then decode returns original key with an embedded NUL byte
  - encode then decode returns original key with a non-NUL control byte

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
