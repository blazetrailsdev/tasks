---
title: "Time holds an epoch past Temporal's range"
status: draft
updated: 2026-12-28
rfc: "0308-date"
cluster: null
packages: ["date", "flipper"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/date/lib/time.ts:771-781` `#timeNewTimew` builds a
`Temporal.Instant` from the nanoseconds, and `Temporal.Instant` holds only
±8.64e21 ns (about year ±275760). Past that it throws a native `RangeError`.
MRI's `timew` is an Integer or Rational of any size
(`vendor/ruby/v3.3.11/time.c:2757` `time_new_timew`), so on ruby 3.3.11
`Time.at(1e20).utc` is `3168873852651-02-22 09:46:40 UTC`, and
`Time.parse("9999999-01-01")` is a Time. `time-obj2vint-keeps-a-bignum-year`
covers the year argument of `Time.new` / `Time.utc`, not this path.

`packages/flipper/lib/expressions/time.ts` rescues that native `RangeError` and
answers `null`, where upstream (`vendor/flipper/v1.5.1/lib/flipper/expressions/time.rb:12-26`)
answers the Time.

## Acceptance criteria

- [ ] `Time.at(1e20).utc()` and `Time.parse("9999999-01-01")` answer the Time
      ruby 3.3.11 does, pinned by a trails test, or the limit is ratified by the
      operator.
- [ ] `Flipper::Expressions::Time.call` no longer rescues `globalThis.RangeError`,
      and its `CONVERGEABLE` receipt naming this story is deleted.
