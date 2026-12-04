---
title: "Numeric#** on a negative base matches MRI's libm to the last digit"
status: done
updated: 2026-12-04
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: divergences
packages: [ruby-compat]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11092
claim: "2026-12-04T14:46:28Z"
assignee: "compat-fuzz-specs-stdlib-helpers"
blocked-by: null
closed-reason: null
---

## Context

compat-fuzz's `numeric-pow` spec (`pnpm compat:fuzz run numeric-pow --seed 1 --count 2000 --iterations 0`)
reports 4 of 2,000 cases where a negative base raised to a non-integral Float
differs from MRI in the last digit of one Complex part, e.g. `-29 ** 98.30003790557384`:
ts `(3.333696966771055e+143+…i)`, rb `(3.3336969667710555e+143+…i)`.

`rbDblComplexNewPolarPi` (`packages/ruby-compat/lib/numeric.ts:390`) mirrors
`rb_dbl_complex_new_polar_pi` (`vendor/ruby/v3.3.11/complex.c:702-721`)
line for line, but computes `abs * Math.cos(Math.PI * ang)` with V8's
`Math.cos` / `Math.sin` / `Math.pow`, where MRI calls glibc's `cos` / `sin` /
`pow` (`cospi` / `sinpi` fall back to `sin((x) * M_PI)` without `__sinpi`,
`complex.c:690-698`). The two libms differ by an ulp on some inputs.

The spec records these cases with a `CONVERGEABLE numeric-pow-complex-libm-ulp` receipt.

## Acceptance criteria

- [ ] Find which call differs (`pow`, `cos` or `sin`) and port a correctly
      rounded or glibc-matching routine for it into ruby-compat, cited to the
      glibc / MRI source.
- [ ] `numeric-pow` matches on 2,000 cases at seeds 1 and 5 with the receipt removed.
- [ ] The diverging inputs are pinned in `packages/ruby-compat/test/compat-fuzz-regressions.trails.test.ts`.
