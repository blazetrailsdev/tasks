---
title: "parity: give compare.ts's overridesColumnReader its own name and drop the export"
status: draft
updated: 2026-12-25
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Review of trails#11854 found two functions of one name that test different things:

- `packages/parity/lib/api-compare/extract-ts-api.ts:6342` `overridesColumnReader(member, name)`:
  whether a getter's body calls `this.get("<its own name>")`.
- `packages/parity/lib/api-compare/compare.ts:4204` `overridesColumnReader(m)`: whether an
  extracted method is flagged `attributeReader` and has `calls`, which excludes a `declare`d
  column. It is exported, but only `compare.ts` uses it.

Both serve the pairing of `def otp_secret`
(`vendor/devise-two-factor/v6.4.1/lib/devise_two_factor/models/two_factor_authenticatable.rb:14-20`)
with `get otp_secret()`.

## Acceptance criteria

- [ ] The `compare.ts` function is not exported, and is renamed or inlined so the two no
      longer share a name.
- [ ] `packages/parity/test/api-compare/config-root.test.ts` passes unchanged, and
      `parity:api --package devise-two-factor` stays at 51/51.
