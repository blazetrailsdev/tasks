---
title: "date: leap?, gregorian_leap? and julian_leap? raise for a wrong argument count"
status: draft
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found in the review of trails#12225. `julian_leap?` and `gregorian_leap?` are defined with arity 1 (`date_s_julian_leap_p`, `date_s_gregorian_leap_p`, `vendor/ruby/v3.3.11/ext/date/date_core.c:2966-3000`), and `leap?` is the latter's alias. Ruby raises `ArgumentError: wrong number of arguments (given 2, expected 1)` for `Date.leap?(1, 2)`, and the same with `given 0` for `Date.leap?`.

`isLeap`, `isGregorianLeap` and `isJulianLeap` in `packages/date/lib/date.ts` do not check arity: `isLeap(1, 2)` answers `false`, and `isLeap()` raises `TypeError: invalid year (not numeric)`. Every other class method trails#12225 touched there calls `checkArity`.

## Acceptance criteria

- [ ] All three raise ruby's `ArgumentError` for zero and for two arguments.
- [ ] A test in `packages/date/test/date.trails.test.ts` pins each.
