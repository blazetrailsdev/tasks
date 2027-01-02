---
title: "Active Record methods take a ruby-compat Hash as they take a plain object"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: records-and-queries
packages: ["activerecord", "ruby-compat"]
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

Found in review of trails#12000 (RFC 0466). These Active Record methods take a
Ruby Hash in Rails but fail on a ruby-compat `Hash`. All but `updateColumns`
fail with String keys too. `where`, `findBy`, `createWith` and `insertAll`
already take one.

- `isExists(h)` answers `false` for a row that exists:
  `constructRelationForExists`
  (`packages/activerecord/lib/relation/finder-methods.ts:486`) tests
  `isPlainObject`, so a `Hash` is read as a primary key. Rails: `when Array,
Hash` then `where!(conditions) unless conditions.empty?`
  (`activerecord/lib/active_record/relation/finder_methods.rb:448-450`). Fix
  this one first, since it raises nothing.
- `updateColumns(h)` with Symbol keys raises "can't write unknown attribute":
  `String(key)` (`packages/activerecord/lib/persistence.ts:627`). Rails:
  `key.to_s` (`activerecord/lib/active_record/persistence.rb:626`).
- `updateAll(h)` sends an UPDATE with no SET: `Object.entries(updates)`
  (`packages/activerecord/lib/relation.ts:962`). Rails: `relation.rb:619-626`.
- `where({ topics: h })` raises "can't quote Hash":
  `packages/activerecord/lib/relation/predicate-builder.ts:103`. Rails:
  `relation/predicate_builder.rb:99-101`.
- `where("title = :t", h)` leaves `:t` in the SQL:
  `packages/activerecord/lib/sanitization.ts`. Rails: `sanitization.rb:168-170`.

Converged shape: each `Hash` test in Rails is true for a plain object and for a
ruby-compat `Hash`, and each `to_s` of a key is `rbObjAsString`.

## Acceptance criteria

- `isExists`, `updateColumns`, `updateAll`, a nested table condition in `where`,
  and named binds each accept a ruby-compat `Hash` with Symbol keys and one with
  String keys, and act as they do for the equal plain object.
- An empty `Hash` passed to `isExists` adds no condition.
- A test for each fails before the change.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

With a `Hash`, `exists?` answers false for a row that exists, `updateAll` raises "Empty list of attributes to change", a nested `where` raises "can't quote Hash", and named binds are left in the SQL as `:t`.
