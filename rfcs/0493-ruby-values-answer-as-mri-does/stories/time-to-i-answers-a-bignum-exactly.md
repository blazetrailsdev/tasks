---
title: "date: Time#to_i answers an epoch past 2**53 exactly"
status: draft
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: dates-and-times
packages: ["date"]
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

Found while checking trails#12215 against ruby 3.3.11. Since that PR,
`Time.utc` answers years past the JS `Date` range, and the epoch it holds is
exact, but `Time#to_i` rounds it.

| Call                                           | trails                | ruby                  |
| ---------------------------------------------- | --------------------- | --------------------- |
| `Time.utc(146138514283, 6, 19, 7, 45, 4).to_i` | `4611686018427388000` | `4611686018427387904` |
| `Time.utc(285428752, 1, 1, 0, 0, 1).to_i`      | `9007199259033600`    | `9007199259033601`    |

`Time#toI` (`packages/date/lib/time.ts:1965`) computes the seconds as a bigint
and returns `Number(seconds)`, which is inexact past 2\*\*53. `tvSec` (`:1971`)
returns the same value. MRI's `time_to_i`
(`vendor/ruby/v3.3.11/time.c:3783`) is `w2v(wdiv(tobj->timew,
WINT2FIXWV(TIME_SCALE)))`, an Integer of any size.

The converged shape answers a `number` while the value is a safe integer and the
`bigint` past it, as `Date#jd` already does for a day that large.

## Acceptance criteria

- [ ] Both calls above, and their negative counterparts, answer the Integer ruby
      3.3.11 does, pinned by a trails test. `tv_sec` does the same.
- [ ] A value within `Number.MAX_SAFE_INTEGER` is still a `number`.
- [ ] The callers of `toI` and `tvSec` that do arithmetic on the result still
      typecheck and work.
