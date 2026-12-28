---
title: "activerecord: an average is turned to text before to_d"
status: draft
updated: 2026-12-07
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat", "activerecord"]
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Surfaced by trails#8494. Rails' `type_cast_calculated_value`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation/calculations.rb:651-654`) casts an
integer or decimal average with `value&.to_d`. `to_d` is defined per receiver class in
`bigdecimal/util` (`vendor/ruby/v3.3.11/ext/bigdecimal/lib/bigdecimal/util.rb`): `Integer#to_d`,
`Float#to_d` (with `Float::DIG` precision), `String#to_d`, `BigDecimal#to_d` (self),
`Rational#to_d(precision)` and `NilClass#to_d`.

`packages/activerecord/lib/relation/calculations.ts#typeCastCalculatedValue`
spells the send `toD(String(value))`: a Float, Integer or BigDecimal average is turned to its
decimal text and parsed back. A non-finite BigDecimal (`NaN`, `Infinity`) parses loosely to `0`,
where `BigDecimal#to_d` answers the receiver.

`toI` (`packages/ruby-compat/lib/numeric.ts:151`) is the model: one function dispatching on the
receiver's class, raising `NoMethodError` for a receiver with no such method.

## Converged so far

Checked against trails `296bd62ad9` on 2026-12-28.

- ruby-compat's `toD` dispatches on the receiver (`packages/ruby-compat/lib/big-decimal.ts:1049`, trails#11797).
- `typeCastCalculatedValue` still writes `toD(String(value))` (`packages/activerecord/lib/relation/calculations.ts:1096`). It is the only such call site left.

## Acceptance criteria

- [ ] `typeCastCalculatedValue`'s average arm is `value == null ? null : toD(value)`, with no `String()` wrap.
- [ ] `calculations.test.ts` green.
