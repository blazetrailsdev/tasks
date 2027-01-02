---
title: "date: a NaN, Bignum or multi-day offset is read as offset_to_sec does"
status: draft
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found in the review of trails#12225, and the same before it. Compared with the bundled extension of ruby 3.3.11 (`ruby --disable-gems -rdate`; plain `ruby` may load a newer date gem).

| Call                                                  | trails                           | ruby                            |
| ----------------------------------------------------- | -------------------------------- | ------------------------------- |
| `DateTime.new(2001, 1, 1, 0, 0, 0, Float::NAN)`       | `2001-01-01TNaN:NaN:NaN+NaN:NaN` | `2001-01-01T00:00:00-596523:14` |
| `DateTime.new(2001, 1, 1).new_offset(Rational(3, 1))` | `2001-01-02T48:00:00+72:00`      | `2001-01-02T16:00:00+72:00`     |

`offset_to_sec` (`vendor/ruby/v3.3.11/ext/date/date_core.c:2365-2445`) casts a Float with `(int)round(n)`, so a NaN becomes `INT_MIN`. Its Rational arm returns 0, which `val2off` reports as `invalid offset is ignored`, when the seconds are not a Fixnum; otherwise it casts `(int)n` with no range check.

`offsetToSec` in `packages/date/lib/date.ts` lets a NaN through its Float arm, so every field of the DateTime is NaN. Its Rational arm truncates a Bignum with `BigInt.asIntN(32, …)` and no warning. The hour under an offset past a day differs in the local-time conversion that reads it.

## Acceptance criteria

- [ ] A NaN offset gives the int C does, and no field of the DateTime is NaN.
- [ ] A Rational or Integer offset whose seconds are a Bignum warns `invalid offset is ignored` under `$VERBOSE` and is read as 0.
- [ ] `new_offset(Rational(3, 1))` answers as ruby does.
- [ ] Trails tests pin each case against `ruby --disable-gems -rdate`.
