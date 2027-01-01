---
title: "Rational#<=> coerces an operand it does not know"
status: closed
updated: 2027-01-01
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
closed-reason: "Done in trails#12064: Rational#cmp uses rbNumCoerceCmp and BigDecimal#compareTo converts a Rational. Pinned in msgpack-fuzz-regressions.trails.test.ts. Checked on trails 00ffb1e3a4, 2027-01-01."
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

The other direction fails too. `BigDecimalCmp`
(`vendor/ruby/v3.3.11/ext/bigdecimal/bigdecimal.c:1544`) converts a `T_RATIONAL`
operand at `a->Prec*VpBaseFig()` digits (`:1564-1566`).
`packages/ruby-compat/lib/big-decimal.ts:453` `BigDecimal#compareTo` has no
Rational arm and answers `null`, so `BigDecimal("1") < Rational(1, 2)` raises
`ArgumentError`, where Ruby answers `false`.

Both predate trails#11973, which found them.

## Acceptance criteria

- [ ] `Rational#cmp` answers `null` or the coerced comparison for any other
      operand, as `rb_num_coerce_cmp` (`vendor/ruby/v3.3.11/numeric.c:484`) does.
- [ ] A trails test pins `<` for `Rational(1, 2)` against `BigDecimal("1")`,
      `BigDecimal("1.5")` and `BigDecimal("NaN")`, with values from ruby 3.3.11.
- [ ] `BigDecimal#compareTo` converts a Rational operand as `BigDecimalCmp` does,
      and a trails test pins `<` for `BigDecimal("1")` against `Rational(1, 2)`.
