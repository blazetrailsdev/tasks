---
title: "or-of-two-cold-in-order-of-relations-keeps-both-sides"
status: ready
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`orBang` in `packages/activerecord/lib/relation/query-methods.ts` puts the structural check off
with `deferUntilNone` while an `inOrderOf` side is waiting for its schema. `or` puts it off for the
receiver first, and that deferred check asks only whether the receiver is none. When both sides
were built cold, differ structurally, and only the argument turns out to be a null relation, the
deferred check raises `ArgumentError`. Built warm, the argument has no order values by then
(`in_order_of` answers `spawn.none!`), so `or!`'s check passes and the receiver's rows come back:
`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation/query_methods.rb:1195-1219`.

    Book.inOrderOf("nullable_status", ["married"]).or(Book.inOrderOf("nullable_status", ["bogus"]))

The deferred relation keeps only the argument's clauses, since it holds only if the receiver is
none. So widening the check is not enough: the receiver's clauses must survive until the schema
says which side is none. For the same reason, other order values left on a side that is none are not
compared again.

## Acceptance criteria

- [ ] With both sides built cold, `or` gives the same rows or the same `ArgumentError` as when built warm, for each of: receiver none, argument none, both none, neither none.
- [ ] `packages/activerecord/test/cases/relation/cold-schema-binds.trails.test.ts` covers all four, and the argument-none case fails before the change.
