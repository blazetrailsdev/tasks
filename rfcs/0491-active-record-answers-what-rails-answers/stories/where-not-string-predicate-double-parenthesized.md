---
title: "where.not on a SQL string emits NOT ((sql)) where Rails emits NOT (sql)"
status: closed
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: records-and-queries
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: "2027-01-02T01:12:30Z"
assignee: "active-record-methods-take-a-ruby-compat-hash"
blocked-by: null
closed-reason: 'FALSIFIED: Rails 8.1.4.1, run locally, prints NOT ((title = ''x'')) for where.not("title = ?", "x") and for the Array and named-bind forms, since build_bound_sql_literal wraps the statement in parentheses (query_methods.rb:1724,1744). Only a bare String gives NOT (title = ''x''). trails already prints both the same way.'
---

## Context

Surfaced on trails#9978 (`relation-where-not-string-sql-overload`).

`Post.where().not("title = ?", "x").toSql()`, and the array form `where().not(["title = ?", "x"])`, both emit
`WHERE NOT ((title = 'x'))`. Rails emits `WHERE NOT (title = 'x')`
(documented at `vendor/rails/v8.0.2/activerecord/lib/active_record/relation/query_methods.rb:22-27`).

Rails' `WhereClause#invert_predicate`
(`vendor/rails/v8.0.2/activerecord/lib/active_record/relation/where_clause.rb:163-168`) inverts a
String predicate as `Arel::Nodes::Not.new(Arel::Nodes::SqlLiteral.new(node))`, i.e. a `Not` over a
bare literal, and the visitor's `NOT (…)` supplies the only parentheses. `wrap_sql_literal`
(`:187-192`) adds a `Grouping` only on the non-inverted `ast` path. The trails port seems to reach
`invert` with the literal already grouped, or to group it in `invertPredicate`, so the visitor's
parentheses double up.

## Acceptance criteria

- `where().not("title = ?", "x")` and `where().not(["title = ?", "x"])` emit `NOT (title = 'x')`.
- `invertPredicate`'s String arm is `new Nodes.Not(new Nodes.SqlLiteral(node))`, line for line with `where_clause.rb:167-168`, and the Grouping comes only from `wrapSqlLiteral` on the `ast` path.
- `relation/where-chain.trails.test.ts`'s "not with a bare SQL string and binds" asserts the exact `NOT (title = 'x')` SQL.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

It still emits `NOT ((title = 'x'))`. `invertPredicate` already has Rails' string arm, so the extra pair of parentheses comes from a caller of it or from the predicate it is given.
