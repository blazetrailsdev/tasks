---
title: "addressable: port 17 missing tests from idna_spec.rb (part 1/2)"
status: in-progress
updated: 2026-12-19
rfc: "0396-package-parity-true-up"
cluster: addressable-tests
packages:
  - "addressable"
deps: []
deps-rfc: []
est-loc: 238
priority: null
pr: trails#11585
claim: "2026-12-19T20:40:22Z"
assignee: "addressable-api-missing-idna-pure-and-more"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package addressable --missing --cached` on trails `3d2c9df2a7` reports these 17 Ruby tests with no TS counterpart.

- `idna_spec.rb → idna-spec.test.ts (part 1/2)`
  - should convert '\347\242\274\346\250\231\346\272\226\350\220\254\345\234\213\347\242\274.com' correctly
  - should reject "​", which has a label of only characters
  - should reject "a.­‍.example", which has a label of only characters
  - should reject "example.﻿", which has a label of only characters
  - should reject "​。example", which has a label of only characters
  - should reject "​．example", which has a label of only characters
  - should reject "​｡example", which has a label of only characters
  - should reject "exampleא.test", which has a label that breaks the
  - should reject "EXAMPLEא.test", which has a label that breaks the
  - should reject "אa.test", which has a label that breaks the
  - should reject "aא.test", which has a label that breaks the
  - should reject "א1.test", which has a label that breaks the
  - should reject "1شركة.23.test", which has a label that breaks the
  - should reject "اب.aא", which has a label that breaks the
  - should keep the label with a NUL in "internal.example\u0000x"
  - should keep the label with a NUL in "example\u0000"
  - should keep the label with a NUL in "\u0000example"

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package addressable --missing` no longer lists any of them.
