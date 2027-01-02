---
title: "The PostgreSQL schema dumper adds no precision or scale of its own"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: schema-and-migrations
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12200
claim: "2027-01-02T01:12:30Z"
assignee: "active-record-methods-take-a-ruby-compat-hash"
blocked-by: null
closed-reason: null
---

## Context

`packages/activerecord/lib/connection-adapters/postgresql/schema-dumper.ts:255-272` overrides
`schemaPrecision` and `schemaScale` to read the SQL type where the column has none. Rails'
PostgreSQL dumper overrides neither
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/postgresql/schema_dumper.rb`,
methods at lines 10-154), so `schema_scale` is `column.scale.inspect if column.scale`
(`abstract/schema_dumper.rb`).

A `numeric(20,0)` column is a `DecimalWithoutScale`, whose scale is `nil`. Rails dumps
`t.decimal "big", precision: 20`; the port dumps
`t.decimal("big", { precision: 20, scale: 0 })`. Seen on PostgreSQL 17.

## Acceptance criteria

- [ ] The PostgreSQL `SchemaDumper` has no `schemaPrecision` or `schemaScale` override.
- [ ] A `numeric(20,0)` column is dumped with `precision: 20` and no `scale`.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Read in the code, not run. Where this note and the text above disagree, this note is current.

Both overrides are still there (`postgresql/schema-dumper.ts:256,265`). PostgreSQL was not run.
