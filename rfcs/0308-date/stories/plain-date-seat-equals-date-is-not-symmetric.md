---
title: "ruby-compat/date: a Temporal.PlainDate seat and the Date it seats are not == in both directions, nor one Hash key"
status: draft
updated: 2026-12-07
rfc: "0308-date"
cluster: null
packages: ["date"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

A `Temporal.PlainDate` is the seat of `Date`
(`packages/ruby-compat/lib/object.ts:118`). `rbEqual`, `cmp` and `rbEql` now agree
between a `Date` and the `PlainDate` that seats it, in both directions. Two
members still do not. Checked against trails `296bd62ad9` on 2026-12-28.

- `rbHash` of the two differs (`Date#hash`, `packages/date/lib/date.ts:5557`;
  `vendor/ruby/v3.3.11/ext/date/date_core.c:6841-6853`), so they are two keys of
  one ruby-compat `Hash`.
- `Date#===` (`caseEquals`, `date.ts:5538`; `date_core.c:6798-6820`) answers `nil`
  for a `Temporal.PlainDate` of the same day.

## Acceptance criteria

- [ ] `rbHash` of a `Date` and of its `Temporal.PlainDate` are equal, so the two
      are one `Hash` key.
- [ ] `Date#===` reads a `Temporal.PlainDate` operand as the Date it seats.
- [ ] A test pins `rbEqual`, `cmp`, `rbEql`, `rbHash` and `===`.
