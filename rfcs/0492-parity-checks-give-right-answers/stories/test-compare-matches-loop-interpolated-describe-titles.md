---
title: "parity:test matches a describe title that interpolates loop values"
status: draft
updated: 2026-12-28
rfc: "0492-parity-checks-give-right-answers"
cluster: test-comparison
packages: ["parity", "omniauth-saml"]
deps:
  - test-compare-expand-same-file-registering-functions
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

A `describe` title that interpolates loop values is recorded differently on the two
sides of `parity:test`. For the loop in the shared group at
`vendor/omniauth-saml/v2.2.5/spec/omniauth/strategies/saml_spec.rb:43`, the Ruby
extractor records one context with the values left out
(`when slo_default_relay_state: , relay_state_param:`). The TypeScript extractor
expands the loop and records one per row with the values filled in
(`when slo_default_relay_state: /signed-out, relay_state_param: //attacker.test`), from
`packages/omniauth-saml/test/omniauth/strategies/saml-spec.test.ts:58`. The two paths
never compare equal.

This is half of the four wrong-describe rows omniauth-saml has after trails#11975. The
other half is `test-compare-expand-same-file-registering-functions`: the shared group is
a same-file function there, called at `:508` and `:614`. That story comes first.

## Acceptance criteria

- [ ] A loop-generated `describe` title with interpolated values compares equal to its
      Ruby `context`.
- [ ] `pnpm parity:test --package omniauth-saml` reports no wrong-describe row, with
      `saml-spec.test.ts` unchanged, and no package gains a wrong-describe or missing row.
- [ ] An extractor test covers it, and fails on the current code.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`pnpm parity:test --package omniauth-saml` reports 48/48 with 4 wrong describes and 14 extra tests.
