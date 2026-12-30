---
title: "schema-dumper-pg-drops-invented-precision-and-scale-overrides"
status: draft
updated: 2026-12-30
rfc: "0296-activerecord"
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
