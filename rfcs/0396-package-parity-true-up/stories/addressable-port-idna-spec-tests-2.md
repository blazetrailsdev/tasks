---
title: "addressable: port 16 missing tests from idna_spec.rb (part 2/2)"
status: in-progress
updated: 2026-12-19
rfc: "0396-package-parity-true-up"
cluster: addressable-tests
packages:
  - "addressable"
deps: []
deps-rfc: []
est-loc: 224
priority: null
pr: trails#11585
claim: "2026-12-19T20:40:22Z"
assignee: "addressable-api-missing-idna-pure-and-more"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package addressable --missing --cached` on trails `3d2c9df2a7` reports these 16 Ruby tests with no TS counterpart.

- `idna_spec.rb → idna-spec.test.ts (part 2/2)`
  - should keep the label with a NUL in "\u0000"
  - should keep the label with a NUL in "a.\u0000.b"
  - should convert 'www.google.com' correctly
  - should convert 'www.詹姆斯.com' correctly
  - should convert 'www.ほんとうにながいわけのわからないどめいんめいのらべるまだながくしないとたりない.w3.mag.keio.ac.jp' correctly
  - should convert '点心和烤鸭.w3.mag.keio.ac.jp' correctly
  - should convert '가각갂갃간갅갆갇갈갉힢힣.com' correctly
  - should convert '\347\242\274\346\250\231\346\272\226\350\220\254\345\234\213\347\242\274.com' correctly
  - should convert 'リ宠퐱卄.com' correctly
  - should convert 'ﾯ' correctly
  - should convert '🌹🌹🌹.ws' correctly
  - should handle two adjacent '.'s correctly
  - should keep the empty labels in "."
  - should keep the empty labels in ".."
  - should keep the empty labels in ""
  - should keep the label with a NUL in "\u0000"

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package addressable --missing` no longer lists any of them.
