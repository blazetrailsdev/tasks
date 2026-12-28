---
title: "date-current-answers-the-plain-date-value"
status: draft
updated: 2026-12-28
rfc: "0299-activesupport"
cluster: null
packages: []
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

Found reviewing trails#11996, which records the operator's ruling of 2026-12-28 that a Ruby `::Date` value is a `Temporal.PlainDate` (`docs/porting/dates.md`).

`Date.current`, `Date.yesterday` and `Date.tomorrow` answer `@blazetrails/date`'s own `Date` instead (`packages/activesupport/lib/core-ext/date/calculations.ts:49-63`: `new RubyDate(zone.today())`, `new RubyDate(RubyDate.today())`). `date-current-answers-a-ruby-date` (RFC 0158) made them do so before the ruling. So `Date.today` and `Date.current` answer different types.

In Rails `Date.current` is `::Time.zone ? ::Time.zone.today : ::Date.today`, and the other two are `::Date.current.yesterday` / `.tomorrow` (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/core_ext/date/calculations.rb:37-50`).

Converged shape: `current()` is `timeZone() ? timeZone().today() : RubyDate.today()`, a `Temporal.PlainDate`, and `yesterday` / `tomorrow` follow it. The Date calculations that callers reach as methods on `RubyDate.prototype` (`calculations.ts:272-340`) must stay reachable for the value they now get.

## Acceptance criteria

- [ ] `Date.current`, `Date.yesterday` and `Date.tomorrow` answer a `Temporal.PlainDate`, with Rails' bodies.
- [ ] Callers in `core-ext/date-and-time/calculations.ts` that write `RubyDate.current().toDate()` drop the conversion.
- [ ] The exception in `docs/porting/dates.md` is removed.
