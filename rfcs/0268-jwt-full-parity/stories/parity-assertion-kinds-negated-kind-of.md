---
title: "parity-assertion-kinds-negated-kind-of"
status: in-progress
updated: 2026-12-08
rfc: "0268-jwt-full-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11249
claim: "2026-12-08T00:57:54Z"
assignee: "jwt-jwk-set-operator-aliases"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/test-compare/assertion-kinds.ts` has no negation for `kindOf`,
so a trails `expect(x).not.toBeInstanceOf(K)` normalizes to a positive `kindOf`
(folded to `instanceOf`), and RSpec's `expect_not_to_be_a/an/kind_of` are unmapped
(pinned as `null` in `packages/parity/test/test-compare/assertion-kinds.test.ts`).
Adding `kindOf <-> notKindOf` to `NEGATION`, `notKindOf -> notInstanceOf` to
`HISTOGRAM_FOLD` and the three RSpec tokens was tried on trails#11242. It surfaced
4 name-matched tests whose negated assertion had been counted as Rails' positive one:
activerecord +2 (e.g. `packages/activerecord/test/cases/dirty.test.ts:170,196`
`.not.toBeInstanceOf(TimeWithZone)` against
`vendor/rails/v8.0.5.2/activerecord/test/cases/dirty_test.rb:66` `assert_kind_of`), mail +1, mysql2 +1.
jwt's `error-spec.test.ts` writes its `not_to be <=` checks with `.not.toSatisfy`
until this lands.

## Acceptance criteria

- The comparer change above lands, with its test updated.
- The 4 surfaced tests converge on their Rails assertions (no ratchet growth).
- jwt `error-spec.test.ts` negated checks move back to `.not.toBeInstanceOf`.
