---
title: "ruby-compat: add BigDecimal#% and raise on an unknown BigDecimal#round mode"
status: in-progress
updated: 2026-12-24
rfc: "0422-rails-i18n-gem-port"
cluster: trails-i18n-setup
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 140
priority: null
pr: trails#11797
claim: "2026-12-24T15:42:02Z"
assignee: "big-decimal-modulo-and-round-mode-check"
blocked-by: null
---

## Context

RFC § Design 4. **Part of the smallest useful slice.** Two gaps in ruby-compat,
both checked against Ruby 3.3.11:

- `numericModulo` (`packages/ruby-compat/lib/numeric.ts:394`) has no BigDecimal arm.
  `numericModulo(new BigDecimal("1.21"), 1)` raises `TypeError: Integer can't be
coerced into BigDecimal`; Ruby answers `0.21e0`. `BigDecimal#div`
  (`packages/ruby-compat/lib/big-decimal.ts:311`) already has the floored quotient.
  The gem needs it in `one_few_other.rb`, which reads `n.to_d % 1`, and in every rule
  that takes `n % 10` of a BigDecimal count.
- `BigDecimal#round` (`big-decimal.ts:407`) treats an unknown mode as half up
  (`roundsAway`'s default arm, `:672`). Ruby's `round(0, :nonsense)` raises
  `ArgumentError: invalid rounding mode (nonsense)`. The gem's
  `spec/other/locale_files_spec.rb:28-45` depends on the error: 8.1.1 shipped a
  translated `round_mode` for `zh-TW` that broke every number helper.

## Acceptance criteria

- [ ] `numericModulo` answers a BigDecimal when either side is one. `1.21 % 1` is
      `0.21e0`, `-1.5 % 1` is `0.5e0`, `21 % 10` is `0.1e1`; a zero divisor raises
      `ZeroDivisionError`.
- [ ] `round(n, mode)` raises that `ArgumentError` for any Symbol Ruby does not know, with
      or without the leading colon and even when nothing is rounded off. It still accepts
      every mode Ruby does, `default` included, and the camelCase ones it takes today.
- [ ] Each expected value in the tests was read from Ruby.
