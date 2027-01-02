---
title: "date: an infinite allocator argument raises FloatDomainError, and a Rational year is taken"
status: in-progress
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: dates-and-times
packages: ["date"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12225
claim: "2027-01-02T18:11:38Z"
assignee: "date-allocators-raise-float-domain-error-and-take-a-rational-year"
blocked-by: null
closed-reason: null
---

## Context

Found in the review of trails#12215, and the same on `main` before it. Checked
against ruby 3.3.11.

| Call                                                                        | trails                                                | ruby                         |
| --------------------------------------------------------------------------- | ----------------------------------------------------- | ---------------------------- |
| `Date.jd(Float::INFINITY)`, `Date.civil(Float::INFINITY)`                   | native `RangeError` from `BigInt()`                   | `FloatDomainError: Infinity` |
| `Date.civil(2020, 1, Float::INFINITY)`, and an infinite yday, cwday or hour | `RangeError: float Inf out of range of integer`       | `FloatDomainError: Infinity` |
| `Date.civil(Rational(3, 2), 1, 3)`                                          | native `TypeError: Cannot mix BigInt and other types` | `0001-01-03`                 |

MRI truncates a day, hour, minute or second with `d_trunc`, `h_trunc`,
`min_trunc` and `s_trunc`, which divide with `f_idiv` before `NUM2INT`
(`vendor/ruby/v3.3.11/ext/date/date_core.c:3212-3290`), so an infinite value
raises from the division. In `packages/date/lib/date.ts`, `num2intWithFrac` and
`num2numWithFrac` call `Math.floor` first. `decodeYear` and `guessStyle` there
take a `number | bigint` year, while `checkNumeric` also lets a `Rational`
through.

## Acceptance criteria

- [ ] An infinite jd, year, day, yday, cwday, hour, minute or second raises
      `FloatDomainError: Infinity` from each `Date` and `DateTime` allocator
      whose Ruby call does, and `-Infinity` raises what ruby raises.
- [ ] A `Rational` year answers the day ruby does from `Date.civil`,
      `Date.ordinal` and `Date.commercial`, and their `DateTime` siblings.
- [ ] Trails tests pin each case, with every expectation checked by running
      `ruby -rdate`.
