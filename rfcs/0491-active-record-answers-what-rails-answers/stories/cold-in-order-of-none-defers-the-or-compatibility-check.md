---
title: "or on a cold inOrderOf defers the structural check until the schema loads"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: records-and-queries
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12200
claim: "2027-01-02T01:12:30Z"
assignee: "active-record-methods-take-a-ruby-compat-hash"
blocked-by: null
closed-reason: null
---

## Context

Rails' `or` returns `other.spawn` when the receiver is already `none` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation/query_methods.rb:1195-1205`), before `or!` compares the two relations (`:1207-1212`). `in_order_of` answers `none` when no value casts (`:732`).

In trails a relation built before its model's schema loads does not know yet that it is `none`. trails#11988 carries that as `_pendingNone`, and the relation still holds its order. So with `x = Book.inOrderOf("nullable_status", ["bogus"])` on a cold model, `x.or(other.order("id"))` and `other.or(x)` raise the "structurally compatible" `ArgumentError` from `orBang` (`packages/activerecord/lib/relation/query-methods.ts:975-996`), where a loaded model answers `other`'s rows. `x.or(other)` already matches.

## Acceptance criteria

- [ ] When either side has a `_pendingNone`, the structural comparison waits for the schema: the relation is `other` when the pending side is `none` (as `:1195-1205`), and the same `ArgumentError` is raised on the way to SQL when it is not.
- [ ] The cold and loaded results are equal for both forms, for a value that casts and one that does not, with tests in `cold-schema-binds.trails.test.ts` that fail on the current code.
- [ ] With no `_pendingNone`, `or` still raises in line.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

Both forms raise "structurally compatible" on a cold model, and answer rows on a loaded one. The tests are in `packages/activerecord/test/cases/relation/cold-schema-binds.trails.test.ts`.
