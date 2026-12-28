---
title: "Rational#<=> coerces an operand it does not know"
status: draft
updated: 2026-12-28
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Rational#<=>` with an operand that is not an Integer, Float or Rational goes
through `rb_num_coerce_cmp` (`vendor/ruby/v3.3.11/rational.c:1075`
`rb_rational_cmp`, default arm). `packages/ruby-compat/lib/rational.ts:153`
`Rational#cmp` has no such arm: it hands any other value to `new Rational(other, 1)`.

`rbFSend(new Rational(1, 2), "<", new BigDecimal("1.5"))` therefore raises
`FloatDomainError: 0.15e1`, where ruby 3.3.11 answers `true`. With
`BigDecimal("NaN")` it raises `FloatDomainError: NaN`, where Ruby raises
`ArgumentError: comparison of Rational with BigDecimal failed`.

This predates trails#11973, which found it.

## Acceptance criteria

- [ ] `Rational#cmp` answers `null` or the coerced comparison for any other
      operand, as `rb_num_coerce_cmp` (`vendor/ruby/v3.3.11/numeric.c:484`) does.
- [ ] A trails test pins `<` for `Rational(1, 2)` against `BigDecimal("1")`,
      `BigDecimal("1.5")` and `BigDecimal("NaN")`, with values from ruby 3.3.11.
