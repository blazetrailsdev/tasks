---
title: "jwt: port missing per-alg jwt_spec cases and non-numeric nbf decode tests"
status: draft
updated: 2026-12-18
rfc: "0000-package-parity-true-up"
cluster: jwt-parity-true-up
packages:
  - "jwt"
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package jwt --missing --cached` reports 10 misses in
`jwt_spec.rb`. The `alg: RS*/ES*/PS*` describe blocks in
`packages/jwt/test/jwt-spec.test.ts` (around lines 112–235) do not port every
`it` from `vendor/ruby-jwt/v3.3.1/spec/jwt/jwt_spec.rb`. The missing cases are
`should generate a valid token`, `should decode a valid token`,
`wrong key should raise JWT::VerificationError` and
`wrong key and verify = false should not raise an error`.

It also reports 2 misses in `claims/not_before_spec.rb`: the context "when
decoding a signed token with a non-numeric nbf" (spec lines 35–47).

## Acceptance criteria

- [ ] Every `jwt_spec.rb` case is ported into its matching `alg:` block. Run
      `--missing` to check that the names match.
- [ ] Both non-numeric-nbf cases are ported into
      `test/claims/not-before-spec.test.ts`, with source fixes if they fail.
- [ ] `jwt_spec.rb` and `claims/not_before_spec.rb` show ✓ in `parity:test`.
