---
title: "time-date-class-methods-allocate-receiver-subclass"
status: blocked
updated: 2026-09-25
rfc: "0308-date"
cluster: null
packages: ["date"]
deps:
  - date-parse-returns-temporal-not-the-owned-date-class
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: "2026-09-16T13:48:25Z"
assignee: "globalid-locator-single-argument-deprecation"
blocked-by: "Date.today/.jd and DateTime.now/.jd (packages/date/src/date.ts:4628,4704,5914,6229) return Temporal.PlainDate/PlainDateTime, not Date/DateTime instances, so no receiver subclass can be allocated until those class methods return Date objects"
closed-reason: null
---

## Context

`vendor/rails/v8.1.4.1/activesupport/test/time_travel_test.rb` `test_time_helper_travel_with_time_subclass`
asserts `TimeSubclass.now.class == TimeSubclass` (also `Date.today`, `DateTime.now`), inside and
outside `travel`. In trails it is `it.skip` in `packages/activesupport/test/time-travel.test.ts`:
`packages/date/lib/time.ts` `Time.now` / `Time.at` build through `Time.#atInstant` (hard-coded
`Time`, private static so `this` cannot reach it from a subclass), so a subclass receiver
allocates the base class. `Date.jd` and `Date.today` (`packages/date/lib/date.ts:4708,4789`) return a
`Temporal.PlainDate`, which is not a trails `Date` at all. `DateTime.now` (`:6327`) does return a `DateTime`. Ruby's `time_s_now` / `time_s_at` allocate `klass` (`vendor/ruby/v3.3.11/time.c`).
The travel stubs in `testing/time-helpers.ts` already dispatch on `this` (`time_helpers.rb`, `travel_to`).

## Acceptance criteria

- `Time`/`Date`/`DateTime` class constructors (`now`, `at`, `today`, `jd`) allocate the receiver class.
- Unskip `time helper travel with time subclass` with Rails' 9 assertions.

## LOC limit

**The per-PR LOC limit is LIFTED for RFC 0132.** Stories here may ship as large
a PR as the work honestly needs; do not split a file's burndown, restructure a
test, or leave a remainder unconverged merely to fit a line budget. Every other
constraint (no test renames, mark file only-shrink, no name-gate regression)
still applies.
