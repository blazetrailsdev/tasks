---
title: "trails-tsc reads an ordinary bigint column as unknown"
status: in-progress
updated: 2027-01-02
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12193
claim: "2027-01-01T23:51:35Z"
assignee: "trails-tsc-lets-a-readable-value-outrank-an-unread-annotation"
blocked-by: null
closed-reason: null
---

## Context

Found after trails#12182. `ATTRIBUTE_TYPE_MAP`
(`packages/activerecord-cli/lib/type-virtualization/type-registry.ts:7`) has `big_integer` and no
`bigint`, so `tsTypeFor` falls through to `unknown` for it. `t.bigint("byte_size", { null: false })`
(`examples/electron-writebook/db/schema.ts:73`) therefore gives `get byte_size(): unknown`, and so,
since trails#12182, does an ordinary `t.bigserial` column. A bigint primary key and a `*_id`
column are typed, by separate rules in `lib/type-virtualization/synthesize.ts:443,458`.

`bigint` is the name Rails dumps for any 8-byte integer column
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/schema_dumper.rb`,
`schema_type`: `if column.bigint?` then `:bigint`), and its value is an Integer. In trails the
column casts through `IntegerType` with `limit: 8`
(`packages/activerecord/lib/connection-adapters/postgresql-adapter.ts:939`,
`abstract-mysql-adapter.ts:1050`), whose value type is `number | bigint`
(`packages/activemodel/lib/type/integer.ts:20`).

## Acceptance criteria

- [ ] `trails-tsc` types an ordinary `t.bigint` column as the integer it reads as, never `unknown`,
      and its writer accepts what an `integer` column's writer accepts.
- [ ] The type chosen matches the values `IntegerType` with `limit: 8` returns, inside and outside
      the safe integer range.
- [ ] Tests cover a null and a not-null `t.bigint` column and a `t.bigserial` column, and the
      examples typecheck.
