---
title: "schema-dump-writes-json-default-as-typescript"
status: in-progress
updated: 2026-12-31
rfc: "0296-activerecord"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12129
claim: "2026-12-31T18:19:10Z"
assignee: "schema-dump-writes-json-default-as-typescript"
blocked-by: null
closed-reason: null
---

## Context

A `jsonb` column with `DEFAULT '{"a": [1]}'` is dumped on PostgreSQL 17 as

```ts
t.jsonb("settings", { default: {"a"=>[1]}, null: false });
```

That is not TypeScript, so `db/schema.ts` cannot be compiled or loaded. An empty `{}` default
is fine. `schemaDefault` (`packages/activerecord/lib/connection-adapters/abstract/schema-dumper.ts:109`)
returns `typeCastForSchema`, which is `inspect(value)`
(`packages/activemodel/lib/type/value.ts:67`), and `inspect` writes a hash in Ruby syntax.
Rails does the same (`vendor/rails/v8.1.4.1/activemodel/lib/active_model/type/value.rb`,
`type_cast_for_schema`) because its dump is Ruby.

`schema-dump-writes-infinity-as-typescript` is the same defect for infinite and NaN defaults.

## Acceptance criteria

- [ ] A `json` / `jsonb` column whose default is a non-empty object, nested ones included, is
      dumped as a TypeScript object literal, and the dump loads back to the same default.
