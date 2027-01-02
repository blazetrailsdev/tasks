---
title: "Grouped calculations are typed by their group keys, joined columns included"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: application-surface
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12200
claim: "2027-01-02T01:12:30Z"
assignee: "active-record-methods-take-a-ruby-compat-hash"
blocked-by: null
closed-reason: null
---

## Context

A grouped calculation's type knows neither its keys nor, for a column of a joined table, that it is a hash. In `packages/activerecord/lib/relation.ts` as installed in 0.1.0-alpha0.19 (`dist/relation.d.ts:466-467`, and `minimum` alike):

- `maximum<K extends keyof T & string>(columnName: K)` answers `Hash<unknown, T[K]>` when grouped, so the group keys are `unknown`.
- `maximum(columnName: string | ArelNode)` answers `Promise<unknown>` even on a grouped relation.

trailmap has to cast. `app/controllers/packages-controller.ts`, `firstMerged`, does `model.joins(...).group("t.repository", "t.package").minimum("p.merged_at")` and casts to `Map<[string, string], string>`; without the cast, TS2488 on destructuring the key. Rails answers a Hash for any grouped calculation, whatever the column (`activerecord/lib/active_record/relation/calculations.rb`, `execute_grouped_calculation`). `relation-count-type-is-a-union-even-when-ungrouped` (trails#8307) added the grouped flag this builds on.

## Acceptance criteria

- [ ] On a grouped relation, `minimum`, `maximum`, `sum` and `average` of any column, a joined table's included, are typed as a hash.
- [ ] The key type follows `group`'s arguments: one known column gives its type, several give a tuple, and an unknown string gives a named fallback that can be destructured for several columns.
- [ ] Type tests cover each, and the runtime is unchanged.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Read in the code, not run. Where this note and the text above disagree, this note is current.

The story quotes an older release. The types were not compiled again on this date, so start by compiling its example against `main`.
