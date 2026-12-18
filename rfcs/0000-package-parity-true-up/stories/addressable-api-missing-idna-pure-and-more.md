---
title: "addressable: add 6 missing API members across 2 files"
status: ready
updated: 2026-12-18
rfc: "0000-package-parity-true-up"
cluster: addressable-api
packages:
  - "addressable"
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package addressable --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `idna/pure.rb → idna/pure.ts`
  - to_unicode → toUnicode
  - unicode_normalize_kc → unicodeNormalizeKc
  - punycode_decode → punycodeDecode
  - punycode_delimiter? → isPunycodeDelimiter
  - punycode_decode_digit → punycodeDecodeDigit
- `Inheritance mismatches`
  - idna/pure.ts:InvalidLabel: ruby<StandardError> ts<class missing>

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package addressable --missing` no longer lists any of them.
