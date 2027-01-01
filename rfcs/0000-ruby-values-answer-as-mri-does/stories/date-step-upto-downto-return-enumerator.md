---
title: "Date#step, #upto and #downto answer an Enumerator without a block"
status: draft
updated: 2026-12-21
rfc: "0000-ruby-values-answer-as-mri-does"
cluster: dates-and-times
packages: ["date", "tzinfo"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Date#step`, `Date#upto` and `Date#downto` called without a block return an
Enumerator in Ruby (`RETURN_ENUMERATOR` in `d_lite_step` / `d_lite_upto` /
`d_lite_downto`, `vendor/ruby/v3.3.11/ext/date/date_core.c`). That Enumerator is
re-iterable: each `each` re-runs the method. `packages/date/lib/date.ts` (lines
5482,5483,5488,5500,5508,) returns a single-pass JS `Generator` instead. As a result,
tzinfo's `DateTimeWithOffset#step/upto/downto`
(`vendor/tzinfo/v2.0.6/lib/tzinfo/datetime_with_offset.rb`, `enum = super;
enum.each {|dt| dt.clear_timezone_offset }; enum`) cannot be ported line for line:
`packages/tzinfo/lib/datetime-with-offset.ts` (trails#11676) wraps the generator instead.

## Acceptance criteria

- [ ] With no block, `Date#step/upto/downto` return a re-iterable ruby-compat `Enumerator`, as MRI's `RETURN_ENUMERATOR` does.
- [ ] `DateTimeWithOffset#step/upto/downto` with no block are `enum = super; enum.each(...); return enum`, mirroring the Ruby.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

Walking the answer twice gives 3 dates and then 0.
