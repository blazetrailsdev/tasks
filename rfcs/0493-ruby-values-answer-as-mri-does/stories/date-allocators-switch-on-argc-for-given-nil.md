---
title: "date: Date.civil/jd/ordinal/commercial and DateTime's allocators default a given nil where MRI switches on argc"
status: in-progress
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: dates-and-times
packages: ["date"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#12215
claim: "2027-01-02T12:11:54Z"
assignee: "date-allocators-switch-on-argc-for-given-nil"
blocked-by: null
closed-reason: null
---

## Context

trails#8333 made `Date`'s constructor follow `date_initialize`'s `switch (argc)`
(`vendor/ruby/v3.3.11/ext/date/date_core.c:3495-3526`) for `year` / `month` / `day`: an argument that is
GIVEN is checked, so `Date.new(2020, nil)` raises `TypeError: invalid month (not numeric)`
(`packages/date/lib/date.ts`, the three `arguments.length` lines in the constructor).

The rest of the allocators still use TS default parameters, which swallow an explicitly passed
`undefined` (Ruby `nil`) and substitute the default where MRI raises:

- the constructor's own `start = DEFAULT_SG` (`date_core.c:3515-3516`, `val2sg(vsg, sg)` runs when `argc == 4`)
- `Date.jd` (`date.ts:4708`, `date_s_jd` `date_core.c:3353`)
- `Date.ordinal` (`date.ts:4716`, `date_s_ordinal` `:3418`)
- `Date.civil` (`date.ts:4730`, `date_s_civil` `:3466-3469`, which is `date_initialize(argc, argv, …)` verbatim —
  the port instead applies its own defaults and always calls the constructor with four arguments)
- `Date.commercial` (`date.ts:4745`, `date_s_commercial` `:3601`)
- `DateTime.jd` / `.ordinal` / `.civil` / `.commercial` (`date.ts:6012,6070,6132,6145`, `datetime_s_civil` `:7814` and siblings)

## Converged shape

Each allocator switches on `arguments.length` as its C body switches on `argc`, with the Rails-facing
optional parameters left un-defaulted, and `Date.civil` forwards its arguments to the constructor unchanged.

## Acceptance criteria

- [ ] Each allocator above raises `TypeError` for a given `nil` argument exactly where `ruby -rdate` does, with a test per allocator in `date.trails.test.ts` (verify each expectation by running `ruby`).
- [ ] `Date.civil` no longer re-applies defaults before calling the constructor.
- [ ] `packages/date` tests stay green.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`Date.civil(2020, undefined)` answers 2020-01-01, and `Date.jd(undefined)` answers -4712-01-01. An explicit `undefined` is how trails passes Ruby's nil here. Ruby raises "invalid month (not numeric)" and "invalid jd (not numeric)". The DateTime allocators were read, not run.
