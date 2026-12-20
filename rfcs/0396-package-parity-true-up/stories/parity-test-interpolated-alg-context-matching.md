---
title: "parity: match looped `alg: #{alg}` contexts against TS `alg: ${alg}` describes"
status: in-progress
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: jwt-parity-true-up
packages:
  - "parity"
  - "jwt"
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11609
claim: "2026-12-20T02:39:35Z"
assignee: "parity-test-interpolated-alg-context-matching"
blocked-by: null
closed-reason: null
---

## Context

`parity:test --package jwt` reports 10 misses in `jwt_spec.rb`, but
`packages/jwt/test/jwt-spec.test.ts` has every case. The four looped `alg:`
contexts (HS, RS, ES, PS) all pass (`pnpm vitest run
packages/jwt/test/jwt-spec.test.ts`: 120/120). The cached `rails-tests.json`
and `ts-tests.json` hold the same titles with the same multiplicities. The
misses come from matching. One difference is that the Ruby path reads "alg: " (an empty expansion)
and the TS path reads `alg: <expr>`. Suspected location:
`matchesInterpolatedPath` / its caller in
`packages/parity/lib/test-compare/compare.ts` (around line 614). This is not
yet confirmed as the cause.

## Acceptance criteria

- [ ] Find the root cause and fix it in `packages/parity`. Add a unit test
      that covers a Ruby context interpolated in a loop with the same `it`
      names repeated across iterations.
- [ ] `pnpm parity:test --package jwt --missing` shows `jwt_spec.rb` with
      0 miss. No other package's OK count drops.
