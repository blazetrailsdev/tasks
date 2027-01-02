---
title: "A loaded relation compares with records without a promise"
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

`Relation#equals` (`packages/activerecord/lib/relation.ts`),
`AssociationRelation#equals` (`packages/activerecord/lib/association-relation.ts:92`)
and `CollectionProxy#equals`
(`packages/activerecord/lib/associations/collection-proxy.ts:462`) return a
promise for every comparison with records, even when the records are loaded.
In Rails the three compare in place:
`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:1281-1290`,
`association_relation.rb:14-16` and `associations/collection_proxy.rb:984-986`.
So a caller that cannot await raises on loaded records, where Rails answers:

- `rbEqual` on a relation inside an Array or Hash raises a `TypeError`
  (`packages/ruby-compat/lib/rb-equal.ts`), e.g.
  `assertEqual([author.posts], [[post]])`.
- `or` / `and` raise "structurally compatible" for two association relations as
  CTEs with equal records, through `deepEqual`
  (`packages/activerecord/lib/relation/query-methods.ts`); Rails is
  `query_methods.rb:2327-2338`.

Converged shape: the three keep Rails' arms, and answer a boolean when
`_isRecordsSynchronous` is true for each relation whose records they read. Only
an unloaded relation, whose comparison needs a query, returns a promise.
`deepEqual`'s guard tests for an `async` function, so it has to test the answer
instead, without starting a query. Found in the review of trails#12122.

## Acceptance criteria

- `rbEqual([author.posts], [[...]])` with loaded posts answers true or false.
- `or` accepts two loaded association relations with equal records as CTEs, and
  refuses unequal ones.
- An unloaded relation still raises there and starts no query.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`rbEqual([relation], [[a, b]])` raises `TypeError`, with the relation loaded.
