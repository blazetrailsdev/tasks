---
title: "scaffold-writes-infinite-defaults"
status: in-progress
updated: 2026-12-31
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12106
claim: "2026-12-31T03:30:01Z"
assignee: "scaffold-writes-infinite-defaults"
blocked-by: null
closed-reason: null
---

## Context

Found in the review of trails#12087. `SchemaVisitor#literal` (`packages/app-parity/lib/extract-ruby-app.rb`)
reads `::Float::INFINITY`, `-::Float::INFINITY` and `::Float::NAN` as `{ "$code": "Infinity" }`,
`"-Infinity"` and `"NaN"`, which are valid TypeScript. `isWritable`
(`packages/app-parity/lib/scaffold-schema.ts:26-31`) accepts only an integer `$code`, and `render`
writes every `$code` as a BigInt (`${value.$code}n`). So `trails-parity scaffold` writes
`// TODO db/schema.rb:4: float ["f",{"default":{"$code":"Infinity"}}]` for the column, and a
migration with such a default throws `NotImplementedError`.

Rails writes these defaults for float, date and datetime columns
(`vendor/rails/v8.1.4.1/activemodel/lib/active_model/type/float.rb:44-51`,
`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/postgresql/oid/date.rb`,
`oid/date_time.rb`). The port casts an infinite date to `DateInfinity`
(`packages/activerecord/lib/connection-adapters/postgresql/oid/date.ts`), so check that a number
`Infinity` given as the default of a date or datetime column reaches the database as `infinity`
before `scaffold` writes it.

## Acceptance criteria

- `scaffold` writes `Infinity`, `-Infinity` and `NaN` as the default of a float column, in
  `db/schema.ts` and in a migration, and `packages/app-parity/test/scaffold.test.ts` covers it.
- A date or datetime column gets the same, or stays a TODO with the story that blocks it named.
