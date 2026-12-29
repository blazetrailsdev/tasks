---
title: "rational-mul-and-div-share-one-f-muldiv"
status: in-progress
updated: 2026-12-29
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12014
claim: "2026-12-29T12:14:03Z"
assignee: "rational-mul-and-div-share-one-f-muldiv"
blocked-by: null
closed-reason: null
---

## Context

`vendor/ruby/v3.3.11/rational.c` has one `f_muldiv` (`:794-846`), called by `rb_rational_mul` (`:861`) and
`rb_rational_div` (`:903`), and one `f_rational_new_no_reduce2` (`:506`). In
`packages/ruby-compat/lib/rational.ts`, `Rational#mul` and `#quo` each write out the gcd body, and
`noReduce = true` is repeated at four sites (trails#12014, review finding 1).

Two file-local helpers would restore the C shape, but `packages/ruby-compat/parity/extra-surface-internal-mark.json`
(751) counts each one and may only shrink. trails#12014 first pushed both helpers (0e51e98747), and CI counted 753.

Room for them is in the same file. `fExpt10` and `bigPow` (`rational.ts:554-583`) repeat `intPow`,
`intPowBignum` and `rbBigPow` (`numeric.ts:594-651`), which port the `rb_int_pow` that `f_expt10`
(`rational.c:169`) calls. `numeric.ts` imports `rational.ts`, so sharing them must not make a load-time cycle.

## Acceptance criteria

- [ ] `mul` and `quo` call one `fMuldiv`, with the sign swap of `rational.c:815-818`, and `quo` has the `f_one_p(self)` arm of `:926-928`.
- [ ] `noReduce` is set in one place, `fRationalNewNoReduce2`.
- [ ] The `ruby-compat` internal mark does not rise.
- [ ] `Time.xmlschema` is no slower than before the change, measured on alternated builds.
