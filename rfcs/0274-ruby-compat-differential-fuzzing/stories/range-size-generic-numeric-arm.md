---
title: "Range#size over a BigDecimal endpoint runs ruby_num_interval_step_size's generic arm"
status: in-progress
updated: 2026-12-05
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11164
claim: "2026-12-05T18:05:50Z"
assignee: "grapheme-clusters-port-mri-grapheme-rules"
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

## Acceptance criteria

- [ ] `BigDecimal#-`, `#+` and `#div` are ported, and `rubyNumIntervalStepSize`'s generic arm runs over any Numeric through them.
- [ ] `(BigDecimal("1")..BigDecimal("3")).size` is `3`, pinned in `compat-fuzz-regressions.trails.test.ts`, and `range-methods` generates a BigDecimal endpoint.
- [ ] `Range#size`'s `as number | bigint | Rational` cast (`range.ts`) is removed: `rubyNumIntervalStepSize` takes any Numeric.
