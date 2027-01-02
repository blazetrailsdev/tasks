---
title: "date: a Temporal.PlainDate and the Date it seats hash apart, and Date#=== answers nil"
status: in-progress
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: dates-and-times
packages: ["date"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12215
claim: "2027-01-02T12:11:54Z"
assignee: "date-allocators-switch-on-argc-for-given-nil"
blocked-by: null
closed-reason: null
---

## Context

A `Temporal.PlainDate` is the seat of `Date`
(`packages/ruby-compat/lib/object.ts:118`). `rbEqual`, `cmp` and `rbEql` now agree
between a `Date` and the `PlainDate` that seats it, in both directions. Two
members still do not. Checked against trails `296bd62ad9` on 2026-12-28.

- `rbHash` of the two differs (`Date#hash`, `packages/date/lib/date.ts:5557`;
  `vendor/ruby/v3.3.11/ext/date/date_core.c:6942`), so they are two keys of
  one ruby-compat `Hash`.
- `Date#===` (`caseEquals`, `date.ts:5538`; `date_core.c:6902`) answers `nil`
  for a `Temporal.PlainDate` of the same day.

## Acceptance criteria

- [ ] `rbHash` of a `Date` and of its `Temporal.PlainDate` are equal, so the two
      are one `Hash` key.
- [ ] `Date#===` reads a `Temporal.PlainDate` operand as the Date it seats.
- [ ] A test pins `rbEqual`, `cmp`, `rbEql`, `rbHash` and `===`.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

Their hashes still differ, and `Date#===` answers nil.
