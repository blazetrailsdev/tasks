---
title: "dalli: port 30 missing tests from protocol/test_request_formatter.rb (part 4/5)"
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

- `protocol/test_request_formatter.rb → protocol/test-request-formatter.test.ts (part 4/5)`
  - returns the expected string with no arguments
  - adds noreply when quiet is true
  - returns the expected string with a delay argument
  - raises on a delay that is not a non-negative integer
  - accepts a delay given as a String of decimal digits
  - adds noreply with a delay and quiet argument
  - returns original key for simple ASCII keys
  - returns original key for ASCII keys with special characters
  - returns base64 encoded key for keys with spaces
  - returns base64 encoded key for keys with tabs
  - returns base64 encoded key for keys with newlines
  - returns base64 encoded key for non-ASCII keys (Unicode)
  - returns base64 encoded key for emoji keys
  - returns base64 encoded key for keys with an embedded NUL byte
  - returns base64 encoded key for keys with a non-NUL control byte (e.g. ESC)
  - returns base64 encoded key for keys containing DEL (0x7F)
  - handles empty keys
  - appends P and L tokens to meta_get
  - appends routing tokens to quiet meta_get before the quiet flags
  - appends routing tokens to meta_set
  - appends routing tokens to meta_arithmetic
  - treats nil and empty tokens as no-ops
  - does not treat an empty non-String as a no-op
  - rejects CRLF and null bytes to prevent wire injection
  - rejects whitespace and control characters, which would add meta flags
  - rejects non-String tokens
  - rejects a CRLF-bearing meta_arithmetic initial
  - rejects a CRLF-bearing meta_arithmetic delta
  - rejects a CRLF-bearing meta_arithmetic ttl
  - rejects a CRLF-bearing meta_get ttl

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
