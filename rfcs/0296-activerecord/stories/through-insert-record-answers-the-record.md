---
title: "A has_many through insertRecord answers the record, as Rails does"
status: draft
updated: 2027-01-01
rfc: "0296-activerecord"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`insert_record` answers the record when it is inserted, and `nil` or `false` when it is not.

- `vendor/rails/v8.1.4.1/activerecord/lib/active_record/associations/has_many_through_association.rb:24-34`: `return unless super`, then `save_through_record(record)`, then `record`. The result of `save_through_record` is not used.
- `packages/activerecord/lib/associations/has-many-through-association.ts:116-129` is declared `Promise<boolean>`. It answers `false` for a failed save, and otherwise `this.saveThroughRecord(record)`.
- `saveThroughRecord` (`has-many-through-association.ts:304`) answers `true` from each of its arms only so that `insertRecord` has a value to return. Rails' `save_through_record` (`has_many_through_association.rb:81-88`) has no such return value and no guard for a missing join record.

Callers only test the result today (`collection-association.ts` `concatRecords`, `autosave-association.ts:197,199`), so nothing visible breaks. The value and the extra arms differ from Rails.

## Acceptance criteria

- `HasManyThroughAssociation#insertRecord` awaits `saveThroughRecord(record)` and then answers `record`; after a failed `super` it answers a nullish value, as Rails does.
- `saveThroughRecord` has the arms of `has_many_through_association.rb:81-88`: build, save with a bang if changed, and delete the cached through record in `finally`.
- The declared return types of `insertRecord` on `CollectionAssociation` and `HasManyAssociation` allow the record, and each caller still tests it as Rails does.
- A test on canonical models asserts that `insertRecord` on a `through` association answers the record. It fails on the code before the change.
