---
title: "dalli: port 26 missing tests from protocol/test_request_formatter.rb (part 5/5)"
status: closed
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 364
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Superseded by the RFC 0398 rewrite (2026-12-21): dalli stays a memjs wrapper, the wire layer is excluded from parity, and the gap is re-cut into feature stories measured on trails db4d4aa45b."
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 26 Ruby tests with no TS counterpart.

- `protocol/test_request_formatter.rb → protocol/test-request-formatter.test.ts (part 5/5)`
  - rejects a CRLF-bearing meta_get vivify_ttl
  - rejects a CRLF-bearing meta_get recache_ttl
  - rejects a CRLF-bearing meta_set ttl
  - rejects a CRLF-bearing multi_meta_set ttl
  - rejects a CRLF-bearing meta_delete ttl
  - rejects a CRLF-bearing multi_meta_delete ttl
  - rejects a non-numeric meta_arithmetic initial
  - rejects a non-numeric meta_arithmetic delta
  - rejects a non-numeric meta_arithmetic ttl
  - rejects a non-numeric meta_get ttl
  - rejects a non-numeric meta_get vivify_ttl
  - rejects a non-numeric meta_get recache_ttl
  - rejects a non-numeric meta_set ttl
  - rejects a non-numeric multi_meta_set ttl
  - rejects a non-numeric meta_delete ttl
  - rejects a non-numeric multi_meta_delete ttl
  - accepts a decimal String meta_arithmetic initial and writes it as an Integer
  - accepts a decimal String meta_arithmetic delta and writes it as an Integer
  - accepts a decimal String meta_arithmetic ttl and writes it as an Integer
  - accepts a decimal String meta_get ttl and writes it as an Integer
  - accepts a decimal String meta_get vivify_ttl and writes it as an Integer
  - accepts a decimal String meta_get recache_ttl and writes it as an Integer
  - accepts a decimal String meta_set ttl and writes it as an Integer
  - accepts a decimal String multi_meta_set ttl and writes it as an Integer
  - accepts a decimal String meta_delete ttl and writes it as an Integer
  - accepts a decimal String multi_meta_delete ttl and writes it as an Integer

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
