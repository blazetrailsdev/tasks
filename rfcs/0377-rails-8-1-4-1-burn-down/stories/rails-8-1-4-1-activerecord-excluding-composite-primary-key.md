---
title: "rails-8-1-4-1-activerecord-excluding-composite-primary-key"
status: in-progress
updated: 2026-12-17
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11525
claim: "2026-12-17T04:31:38Z"
assignee: "activerecord-async-load-schema-cache-hit-test"
blocked-by: null
closed-reason: null
---

## Context

Split from `rails-8-1-4-1-activerecord-other-remainder` (RFC 0377).

`vendor/rails/v8.1.4.1/activerecord/test/cases/excluding_test.rb:112-129` adds two
composite-primary-key tests ("result set does not include excluded records for a
composite primary key model", "... from a query for a composite primary key model").
`excluding!` is `where(primary_key => ids).invert`
(`activerecord/lib/active_record/relation/query_methods.rb:1616-1620`). trails'
`excludingBang` (`packages/activerecord/lib/relation/query-methods.ts`) and the where
builder do not handle an Array primary key used as a hash key (they emit
`"cpk_books"."[...]"`), and `RelationHandler` raises "Cannot map composite primary key".

## Acceptance criteria

- [ ] `where({ [cpk]: records })` / relation values build the tuple predicate Rails builds.
- [ ] Both tests ported under their Rails names in `packages/activerecord/test/cases/excluding.test.ts` and pass.
