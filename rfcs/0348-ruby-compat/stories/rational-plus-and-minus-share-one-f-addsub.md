---
title: "rational-plus-and-minus-share-one-f-addsub"
status: draft
updated: 2026-12-29
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`rb_rational_plus` and `rb_rational_minus` hand two Rationals to one `f_addsub`
(`vendor/ruby/v3.3.11/rational.c:655-708`, called from `:742` and in `rb_rational_minus` at `:765`). It divides by the
gcd of the denominators before it multiplies, and builds the result with `f_rational_new_no_reduce2`.

In `packages/ruby-compat/lib/rational.ts`, `Rational#add` and `#minus` cross-multiply the two and leave the
constructor to reduce. Results are equal; the intermediate values are larger and `f_addsub` does not exist.
trails#12014 converged the Integer arms, `*` and `/`, and left this one.

`packages/ruby-compat/parity/extra-surface-internal-mark.json` (751) counts a new file-local helper and only
shrinks, so one has to go. `rational.ts` has its own `rbIntParseCstr`, and `string/convert.ts:27` exports one.

## Acceptance criteria

- [ ] `add` and `minus` with a Rational call one `fAddsub(self, anum, aden, bnum, bden, k)` with the branches of `rational.c:683-707`.
- [ ] The result is built through `fRationalNewNoReduce2`.
- [ ] The `ruby-compat` internal mark does not rise.
- [ ] Tests cover shared and coprime denominators, a zero sum and negative operands, with values from ruby 3.3.11.
