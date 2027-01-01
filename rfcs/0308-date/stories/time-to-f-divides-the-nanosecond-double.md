---
title: "Time#toF divides the nanosecond double, as MRI does"
status: closed
updated: 2027-01-01
rfc: "0308-date"
cluster: packages
packages: ["date"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Done: Time#toF follows rb_time_unmagnify_to_float (trails#12048), and time.trails.test.ts pins the double division. The story's case gives 1750000000.2499998, as Ruby 3.3.11 does. Checked on trails 00ffb1e3a4, 2027-01-01."
---

## Context

`Time#toF` (`packages/date/lib/time.ts`, `return this.toR().toF()`) rounds the exact Rational. MRI does
not: `time_to_f` (`vendor/ruby/v3.3.11/time.c:3812`) calls `rb_time_unmagnify_to_float` (`time.c:596`),
which, when the nanoseconds are not a whole second, converts them to a double first and then divides by
`TIME_SCALE`. The two roundings differ in the last bit:

    Time.at(1750000000, 250, :millisecond).to_f       # ruby 3.3.11: 1750000000.2499998
    Time.at(1750000000, 250, "millisecond").toF()     // 1750000000.25

Scores that Ruby and TypeScript write to one sorted set therefore differ. Found by fuzzing.

## Acceptance criteria

- [ ] `Time#toF` follows `rb_time_unmagnify_to_float`: the whole-second arm, the double division, and the Rational arm for sub-nanosecond times.
- [ ] A test pins `1750000000.2499998` for the case above, and a whole second.
