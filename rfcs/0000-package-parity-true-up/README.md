---
rfc: "0000-package-parity-true-up"
title: "Post-Rails-upgrade true-up: packages at <100% with no open stories"
status: draft
created: 2026-12-18
updated: 2026-12-18
owner: "@deanmarano"
packages:
  - "jwt"
clusters:
  - jwt-parity-true-up
---

# RFC — Post-Rails-upgrade true-up: packages at <100% with no open stories

## Summary

The Rails upgrade is done. One package now sits below 100% with nothing
queued to close the gap. This RFC files that work, so every package under
100% has at least one open story that brings it back to 100%.

## Motivation

Trailmap's Packages page on 2026-12-18 lists 90 packages. Each Rails-counterpart
package below 100% falls into one of two groups:

- **Has open stories** (actionpack, activerecord, activesupport, trailties,
  nokogiri, dalli, redis, tzinfo, omniauth, …). These are already tracked under
  their own RFCs. This RFC leaves them alone.
- **No open stories:** only **jwt** (ruby-jwt 3.3.1). It is at 98.3%: API is
  100% (352/352) and tests are 97.1% (498/513). RFC 0268 closed it at 100%,
  and it has slipped since then.

`pnpm parity:test --package jwt --missing --cached` on trails `origin/main`
`3d2c9df2a7` shows 15 tests short, from 12 misses and 5 skips (2 of the
skips are permanent):

| Ruby file                   | Miss | Skip | Cause                                                                                                                                                                                                   |
| --------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `jwt_spec.rb`               | 10   | 0    | The `RS*`, `ES*` and `PS*` `alg:` blocks in `test/jwt-spec.test.ts` lack the `should decode a valid token` / `wrong key …` cases. For example, the RS block ports only `should generate a valid token`. |
| `claims/not_before_spec.rb` | 2    | 0    | The context "when decoding a signed token with a non-numeric nbf" (`rejects the token` and `accepts the token when nbf verification is disabled`) was never ported.                                     |
| `token_spec.rb`             | 0    | 4    | `it.skip("signs the token")` placeholders marked `BLOCKED: jwt-jwk-rsa-set-port`. That blocker has landed (`jwk/set_spec.rb` is 19/19 ✓).                                                               |
| `encoded_token_spec.rb`     | 0    | 1    | `it.skip("raises an error")` at line 322.                                                                                                                                                               |

## Design

The fix is test porting, plus whatever small source fixes the ported tests
turn up. No new API is needed, because API parity is already 100%.

- **jwt-spec-alg-blocks-and-nbf:** port the missing per-algorithm cases in
  `jwt_spec.rb` and the non-numeric-nbf context in `not_before_spec.rb`.
- **jwt-unskip-token-and-encoded-token:** replace the 4 `token_spec` skips
  with real ports now that the JWK RSA set exists. Then port or justify the
  `encoded_token_spec` skip.

## Non-goals

- **Packages that already have open stories:** their RFCs own their gaps. If
  a package's open stories turn out not to cover its whole gap, that is a
  refine of that package's RFC, not this one.
- **trails-only packages** (ruby-compat, trails-tsc, website, …): they have
  no Rails counterpart to reach 100% against.

## Alternatives considered

- **Reopen RFC 0268:** state sync re-closes RFCs, and `rfc-status` cannot
  reopen a closed RFC. A fresh RFC is simpler.
- **File stories under the jwt package RFC (0319):** that would work for jwt
  alone. A dedicated RFC gives the "true up after the upgrade" sweep one place
  to land if a later measurement turns up more story-less packages.

## Rollout

1. jwt-spec-alg-blocks-and-nbf, jwt-unskip-token-and-encoded-token, which are
   independent and can run in parallel.

## Verification

- `pnpm parity:test --package jwt` reports 513/513 (permanent skips aside).
  Trailmap shows jwt at 100%.
- After this RFC, trailmap shows no Rails-counterpart package below 100% with
  0 open stories.

## Open questions

1. **Is `encoded_token_spec.rb`'s skipped "raises an error" portable?** Decide
   in jwt-unskip-token-and-encoded-token. If it depends on Ruby-only
   behaviour, mark it permanent with a reason.

## Stories

| Story                                                                               | Status | Est LOC |
| ----------------------------------------------------------------------------------- | ------ | ------- |
| [jwt-spec-alg-blocks-and-nbf](stories/jwt-spec-alg-blocks-and-nbf.md)               | draft  | 150     |
| [jwt-unskip-token-and-encoded-token](stories/jwt-unskip-token-and-encoded-token.md) | draft  | 100     |

## Changelog

- 2026-12-18: initial RFC
