---
title: "TimeWithZone before?/after? are DateAndTime::Calculations methods, not instance fields"
status: done
updated: 2026-12-07
rfc: "0279-useragent-extraction"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11217
claim: "2026-12-07T03:45:30Z"
assignee: "test-compare-credits-parameterised-shared-helpers"
blocked-by: null
closed-reason: null
---

## Context

`DateAndTime::Calculations#before?` / `#after?`
(`vendor/rails/v8.0.5.2/activesupport/lib/active_support/core_ext/date_and_time/calculations.rb:67-75`)
are methods: `self < date_or_time` / `self > date_or_time`. trails#11212 made
`Comparable` an includable module, but `packages/activesupport/lib/time-with-zone.ts:710-712`
still carries `isBefore = lessThan; isAfter = greaterThan;` as per-instance
fields aliased to the ruby-compat free functions, the same shape trails#11212
removed for Comparable's own members.

## Acceptance criteria

- [ ] `isBefore` / `isAfter` are methods ported from `calculations.rb:67-75`
      (`return this.lessThan(dateOrTime)` / `this.greaterThan(dateOrTime)`),
      living where `DateAndTime::Calculations` is ported and mixed into
      `TimeWithZone` the way Rails mixes it, not as per-instance fields.
- [ ] No `isBefore` / `isAfter` field remains in `time-with-zone.ts`.
