---
title: "Move Ruby core Enumerable#sum (enum_sum) from activesupport into ruby-compat's Enumerable"
status: draft
updated: 2026-12-07
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: ["activesupport", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Enumerable#sum` is Ruby core, `vendor/ruby/v3.3.11/enum.c:4760` `enum_sum`, with its memo helpers at `enum.c:4530-4720` (`sum_iter`, `sum_iter_fixnum` / `_bignum` / `_rational` / `_some_value`, `sum_iter_Kahan_Babuska`, `sum_iter_normalize_memo`, `int_range_sum`). Rails does not define it: `core_ext/enumerable.rb:241-253` only overrides `Range#sum` and calls `super` into it.

trails#8271 ported it faithfully, but in `packages/activesupport/lib/enumerable-utils.ts` as the exported function `sum(collection, ...args)`, not in ruby-compat. Its supporting MRI pieces (`numericPlus`, `rbPlus`, `rbBigNorm`, `rbDbl2num`, `rbFloatTypeP`, `rbIntegerTypeP`, `Complex`) already live in `packages/ruby-compat/lib/numeric.ts` / `complex.ts`. ruby-compat's `Enumerable` module (`packages/ruby-compat/lib/enumerable.ts`, `Init_Enumerable` at `enum.c:5047`) is the mixin where `each`-derived members belong, and it holds `findAll` / `map` / `first` / `isAny` today.

`Array#sum` is also a separate MRI method, `vendor/ruby/v3.3.11/array.c:7985` `rb_ary_sum`, with its own `goto init_is_a_value` / `not_exact` / `not_float` flow. trails routes arrays through the `enum_sum` port, which gives the same values but not the same control flow.

## Converged so far

Checked against trails `68bf2aeacf` on 2026-12-01.

- sum and its sumIter\* helpers live in ruby-compat/lib/enumerable.ts (:1062, :1188) and activesupport/lib/core-ext/enumerable.ts:249 keeps only Range#sum.
- the Array#sum decision is not recorded.

## Acceptance criteria

- [ ] activesupport's `Range#sum` (`core-ext/enumerable.ts`) calls that member as its `super`, and `enumerable-utils.ts` no longer defines `sum`. activesupport callers and tests are re-pointed.
- [ ] Decide whether `Array#sum` (`array.c:7985`) needs its own port. If an observable difference from `enum_sum` exists, port it; otherwise record the reason in this story's closing note.
