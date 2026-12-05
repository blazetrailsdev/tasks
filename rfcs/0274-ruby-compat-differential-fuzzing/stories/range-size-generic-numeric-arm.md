---
title: "Range#size over a BigDecimal endpoint runs ruby_num_interval_step_size's generic arm"
status: draft
updated: 2026-12-05
rfc: "0274-ruby-compat-differential-fuzzing"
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

`Range#size` (`packages/ruby-compat/lib/range.ts`) admits any Numeric
endpoint, as `range_size` does (`vendor/ruby/v3.3.11/range.c:836-854`), and
hands it to `rubyNumIntervalStepSize` (`packages/ruby-compat/lib/numeric.ts`).
That function ports `ruby_num_interval_step_size`'s generic arm
(`vendor/ruby/v3.3.11/numeric.c:2827-2840`) for Rational only, so a
BigDecimal endpoint reaches `rubyFloatStepSize(Number(bd), …)` and answers
`NaN`. MRI answers `(BigDecimal("1")..BigDecimal("3")).size` → `3`. The
generic arm needs `BigDecimal#-`, `#+` and `#div`
(`ext/bigdecimal/bigdecimal.c`), which `big-decimal.ts` does not port.
The Rational arm also answers `Rational#div`'s JS `number`, so a count past
2^53 loses precision where MRI answers a Bignum.

## Acceptance criteria

- [ ] `BigDecimal#-`, `#+` and `#div` are ported, and `rubyNumIntervalStepSize`'s generic arm runs over any Numeric through them.
- [ ] `(BigDecimal("1")..BigDecimal("3")).size` is `3`, pinned in `compat-fuzz-regressions.trails.test.ts`, and `range-methods` generates a BigDecimal endpoint.
- [ ] The generic arm keeps a count past 2^53 exact.
- [ ] `Range#size`'s `as number | bigint | Rational` cast (`range.ts`) is removed: `rubyNumIntervalStepSize` takes any Numeric.
