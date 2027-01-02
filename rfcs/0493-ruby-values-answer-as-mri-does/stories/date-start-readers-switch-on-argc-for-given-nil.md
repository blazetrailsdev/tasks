---
title: "date: Date.today, valid_civil?, new_start and the other readers of start default a given nil where MRI raises"
status: in-progress
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: dates-and-times
packages: ["date"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12225
claim: "2027-01-02T18:11:38Z"
assignee: "date-allocators-raise-float-domain-error-and-take-a-rational-year"
blocked-by: null
closed-reason: null
---

## Context

trails#12215 made the allocators of `Date` and `DateTime` switch on argc, so a given nil raises as in MRI. The other readers of `start` in `packages/date/lib/date.ts` still declare `start = DEFAULT_SG`, and a TS default swallows an explicitly passed `undefined`.

Checked with ruby 3.3.11. Each of these raises `TypeError: no implicit conversion to float from nil`; trails answers with the default start:

- `Date.today(nil)`, `DateTime.now(nil)` (`date_s_today`, `datetime_s_now`)
- `Date.valid_jd?(1, nil)`, `valid_civil?(2001, 1, 1, nil)`, `valid_ordinal?(1, 1, nil)`, `valid_commercial?(1, 1, 1, nil)`
- `Date.new.new_start(nil)` (`d_lite_new_start`)
- `Date.parse("2001-02-03", true, nil)` and the other parsing constructors that take `start`

The C bodies are in `vendor/ruby/v3.3.11/ext/date/date_core.c`, each running `val2sg(vsg, sg)` when `argc` covers the start. `val2sg` in `date.ts` already raises for a nil, so the defaults are what hides it.

## Acceptance criteria

- [ ] Each method above, and every other method in `date.ts` that takes `start`, raises for a given nil where `ruby -rdate` does, with each expectation checked by running `ruby`.
- [ ] No `start = DEFAULT_SG` default remains on a public method whose C body switches on argc.
- [ ] A test per method in `packages/date/test/date.trails.test.ts`.
