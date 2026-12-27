---
title: "omniauth-oauth2-spec-matched-by-parity-test"
status: in-progress
updated: 2026-12-27
rfc: "0391-omniauth"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11947
claim: "2026-12-27T18:04:54Z"
assignee: "omniauth-oauth2-spec-matched-by-parity-test"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package omniauth-oauth2` reports 0/79 tests with 79 misplaced, although all 79 are ported in `packages/omniauth-oauth2/test/omniauth/strategies/oauth2.test.ts`. `rubyToConventionTs` (`packages/parity/lib/test-compare/compare.ts:328-356`) strips `_spec` only for the packages it names, and `omniauth-oauth2` is not one, so it looks for `oauth2-spec.test.ts`.

Naming it there gives 79/79, and exposes assertion mismatches the misplacement hid: 3 in count and 28 in kind. The assertion ratchet (`packages/parity/lib/test-compare/assertion-ratchet.ts`) refuses a rise, so the mapping and the assertions have to land together.

The three count mismatches, Ruby against trails, in `vendor/omniauth-oauth2/v1.10.2/spec/omniauth/strategies/oauth2_spec.rb`:

- "exchanges the code for a token that doesn't expire" (2, 3)
- "finishes each one with its own redirect URI and PKCE verifier, in any order" (16, 20)
- "still removes the stored sign-in" (4, 5)

Most kind mismatches are `start_with` and `include` ported as `toMatch` or `toMatchObject`, and `not_to have_key` ported as `not.toContain`. The breakdown is in `packages/parity/lib/test-compare/output/convention-comparison.json` after `pnpm parity:test --assertions`.

## Acceptance criteria

- [ ] `rubyToConventionTs` maps `omniauth-oauth2`'s spec to `omniauth/strategies/oauth2.test.ts`, and `parity:test` reports 79/79 with none misplaced.
- [ ] `omniauth-oauth2` has no assertion count, kind or value mismatch.
