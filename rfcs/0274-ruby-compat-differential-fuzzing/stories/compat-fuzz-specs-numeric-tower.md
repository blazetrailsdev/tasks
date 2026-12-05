---
title: "compat-fuzz specs for Rational, Complex, BigDecimal and Range arithmetic, converged"
status: in-progress
updated: 2026-12-05
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: specs
packages: [ruby-compat]
deps: [compat-fuzz-wire-carries-structured-values]
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11138
claim: "2026-12-05T04:28:42Z"
assignee: "compat-fuzz-specs-hash"
blocked-by: null
closed-reason: null
---

## Context

trails#11066 covered Integer and Float operators. `rational.ts`, `complex.ts`,
`big-decimal.ts` and `range.ts` port arithmetic, rounding, `to_s`, `coerce`,
`step` and `each` with no spec. The first pass found `Complex#inspect` and
`BigDecimal#inspect` divergences, and trails#11066 fixed and pinned both. This
story owns the rest of each class's surface.

## Acceptance criteria

- [ ] Specs for the arithmetic, comparison, rounding and conversion methods of each class (`rational.c`, `complex.c`, `ext/bigdecimal/bigdecimal.c`, `range.c`).
- [ ] Each divergence is converged onto MRI and pinned in a regression test.
- [ ] Every new spec matches on 2,000 cases at a fixed seed, apart from the RFC's JS-representation statuses and ratified `permanent` entries.

## Verification

```sh
pnpm compat:fuzz run <each new spec> --seed 5 --count 2000 --iterations 0
pnpm vitest run packages/ruby-compat/test/compat-fuzz-regressions.trails.test.ts
```
