---
title: "time-date-class-methods-allocate-receiver-subclass"
status: blocked
updated: 2026-12-28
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
blocked-by: "waits on date-parse-returns-temporal-not-the-owned-date-class: Date.today and Date.jd (packages/date/lib/date.ts:4789,4708) return a Temporal.PlainDate, not a trails Date, so no receiver subclass can be allocated. DateTime.now already returns a DateTime (:6327). Checked at trails dfe898c189."
closed-reason: null
---

## Context

`vendor/rails/activesupport/test/time_travel_test.rb` `test_time_helper_travel_with_time_subclass`
asserts `TimeSubclass.now.class == TimeSubclass` (also `Date.today`, `DateTime.now`), inside and
outside `travel`. In trails it is `it.skip` in `packages/activesupport/src/time-travel.test.ts`:
`packages/date/src/time.ts` `Time.now` / `Time.at` build through `Time.#atInstant` (hard-coded
`Time`, private static so `this` cannot reach it from a subclass), so a subclass receiver
allocates the base class. `Date.today` / `DateTime.now` / `.jd` (`packages/date/src/date.ts`)
likewise. Ruby's `time_s_now` / `time_s_at` allocate `klass` (`vendor/ruby/time.c`).
The travel stubs in `testing/time-helpers.ts` already dispatch on `this` (`time_helpers.rb:179-191`).

## Acceptance criteria

- `Time`/`Date`/`DateTime` class constructors (`now`, `at`, `today`, `jd`) allocate the receiver class.
- Unskip `time helper travel with time subclass` with Rails' 9 assertions.

## LOC limit

**The per-PR LOC limit is LIFTED for RFC 0132.** Stories here may ship as large
a PR as the work honestly needs; do not split a file's burndown, restructure a
test, or leave a remainder unconverged merely to fit a line budget. Every other
constraint (no test renames, mark file only-shrink, no name-gate regression)
still applies.
