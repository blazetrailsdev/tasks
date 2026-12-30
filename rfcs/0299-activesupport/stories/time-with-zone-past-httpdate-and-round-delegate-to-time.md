---
title: "TimeWithZone#past?, future?, httpdate and round delegate to Time as Rails does"
status: draft
updated: 2026-12-30
rfc: "0299-activesupport"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found while merging trails#12048, which made `toI`, `toF`, `compareTo` and `eql` delegate to `utc()`. Four more `TimeWithZone` methods still compute their own answer (`packages/activesupport/lib/time-with-zone.ts`, Rails file `activesupport/lib/active_support/time_with_zone.rb`):

- `isPast` (`time-with-zone.ts:652`) and `isFuture` (`:656`) compare `_epochMs` with `currentTime().getTime()`, so a time earlier or later within the current millisecond answers `false`. Rails: `utc.past?` (`time_with_zone.rb:260`) and `utc.future?` (`:285`), which compare the full instant (`core_ext/date_and_time/calculations.rb:47`, `:52`).
- `httpdate` (`time-with-zone.ts:491`) formats the string by hand from `_utcPlain`. Rails: `utc.httpdate` (`time_with_zone.rb:202`).
- `round` (`time-with-zone.ts:776`) takes a number of seconds, rounds milliseconds, and throws `RangeError` for `round(0)`. Rails has no `round` here: it reaches `method_missing` (`time_with_zone.rb:555`), which is `wrap_with_time_zone(time.round(ndigits))`, so the argument is a count of fraction digits. `twz.round(3)` keeps milliseconds in Rails and rounds to 3 seconds in trails.

`Time#round`, `Time#httpdate` and the `Time` `isPast` / `isFuture` already exist (`packages/date/lib/time.ts`, `packages/activesupport/lib/core-ext/date-and-time/calculations.ts:130`).

Related: `retire-time-travel-current-time-helpers`, about the `currentTime` helper that `isPast` and `isFuture` read.

## Acceptance criteria

- `isPast` is `this.utc().isPast()` and `isFuture` is `this.utc().isFuture()`.
- `httpdate` is `this.utc().httpdate()`; the private `_utcPlain` reader and any name tables left unused are deleted.
- `round(ndigits)` answers `time.round(ndigits)` wrapped in the zone as `wrap_with_time_zone` does (`time_with_zone.rb:597`), with no `RangeError` arm.
- A trails test covers `isPast` / `isFuture` inside one millisecond, and `round(3)` and `round(0)` on a time with nanoseconds. It fails on the present code.
