---
title: "date: Time spells <=> as compare where Date and TimeWithZone spell it compareTo"
status: draft
updated: 2026-12-07
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: ["date", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Ruby `Time` includes `Comparable` and defines `<=>` (`time_cmp`, `vendor/ruby/v3.3.11/time.c:3951`), so `time > other` is `Comparable#>` (`cmp_gt`, `vendor/ruby/v3.3.11/compar.c`). In trails, `@blazetrails/date`'s `Time` spells `<=>` as `compare` (`packages/date/src/time.ts:1539`), while `Date` (`packages/date/src/date.ts:4234`) and `TimeWithZone` (`packages/activesupport/src/time-with-zone.ts:691`) spell it `compareTo`. ruby-compat's `Comparable` operators (`greaterThan` and the others, through `cmpint`, `packages/ruby-compat/src/comparable.ts:273`) call `this.compareTo`, so calling `greaterThan` on a `Time` throws `TypeError: this.compareTo is not a function`.

This surfaced in trails#9218: `TestAdapter#filtered_time?` (`vendor/rails/v8.0.2/activejob/lib/active_job/queue_adapters/test_adapter.rb:61-63`, `job.scheduled_at > at`) crashed. The call site was switched to `rbCmpint(cmp(a, b), a, b) > 0`, which works because `cmp` special-cases a `compare`-spelled Time.

## Converged so far

Checked against trails `5cb66df290` on 2026-12-14.

- `greaterThan.call(time, other)` answers, and the `rbObjClassname(a) === "Time"` arm is gone from `cmp`.
- `Time` still spells `<=>` as `compare` (`packages/date/lib/time.ts:1780`), where `Date` (`date.ts:4214`) and `TimeWithZone` spell it `compareTo`.

## Acceptance criteria

- [ ] `Time`, `Date` and `TimeWithZone` share one `<=>` spelling, chosen by `docs/ruby-ts-conventions.md`.
- [ ] A test calls `Comparable#>` on a `@blazetrails/date` `Time`.
