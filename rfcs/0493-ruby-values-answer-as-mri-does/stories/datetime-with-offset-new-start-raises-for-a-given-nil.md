---
title: "tzinfo: DateTimeWithOffset#new_start defaults a given nil where ruby raises"
status: draft
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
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

Found while closing `date-start-readers-switch-on-argc-for-given-nil` (trails#12225), which made `DateTime#newStart` in `packages/date/lib/date.ts` switch on argc. `TZInfo::DateTimeWithOffset#new_start(start = Date::ITALY)` (`vendor/tzinfo/v2.0.6/lib/tzinfo/datetime_with_offset.rb:115-117`) passes its argument on through a bare `super`, so `new_start(nil)` raises `TypeError: no implicit conversion to float from nil` from `d_lite_new_start` (`vendor/ruby/v3.3.11/ext/date/date_core.c:5834-5846`).

`packages/tzinfo/lib/datetime-with-offset.ts:65` declares `newStart(start: number = Date.ITALY)`, and the TS default swallows an explicitly passed `undefined`, so a given nil answers the Italian start.

## Acceptance criteria

- [ ] `DateTimeWithOffset#newStart` raises `no implicit conversion to float from nil` for a given `undefined`, and still defaults to `Date.ITALY` with no argument.
- [ ] A trails test in `packages/tzinfo/test/` pins both.
