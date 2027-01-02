---
title: "Migration option types accept what Rails accepts"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: schema-and-migrations
packages: ["activerecord"]
deps:
  - schema-query-and-enum-options-name-their-keys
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

`trails-parity scaffold` translates Ruby migrations into trails ones. These calls are
valid in Rails, and trails passes their options through at runtime, but they do not
typecheck because the option types of the TypeScript signatures are too narrow:

- `t.string("e", { index: { unique: true } })`: `ColumnOptions.index` is `boolean`
  (`packages/activerecord/lib/connection-adapters/abstract/schema-definitions.ts:315`).
  Rails takes a Hash (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/schema_definitions.rb:491`).
- `addIndex("x", "a", { opclass: "gin_trgm_ops" })`: `AddIndexOptions.opclass` is a record
  only (`schema-definitions.ts:354`).
- `changeColumn("x", "a", "decimal", { using: "a::decimal" })`: `ColumnOptions` has no
  `using` (`packages/activerecord/lib/migration.ts:485`).
- `dropTable("x", { id: "uuid" }, (t) => {})`, the reversible form: `dropTable` takes only
  `ifExists`, `force` and `temporary` (`migration.ts:410`). Rails takes `**options`
  (`abstract/schema_statements.rb:559`).
- `removeIndex("x", { column: "a", unique: true })`: `RemoveIndexOptions` has no `unique`
  (`migration.ts:105`, `schema_statements.rb:998`).
- `removeForeignKey("x", "y", { onDelete: "nullify" })`: the options have only `column`,
  `name`, `toTable` and `ifExists` (`migration.ts:578`, `schema_statements.rb:1247`).

`removeColumn` and `removeReference` had the same gap and were widened with the scaffold
change.

## Acceptance criteria

- [ ] Each call above typechecks in a class that extends `Migration.get(8.1)`, and in the
      `createTable` / `changeTable` block for the first one.
- [ ] `packages/activerecord/dx-tests/migration-options.test-d.ts` covers each of them.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

Compiled against the built package: the `index`, `opclass`, `using`, `dropTable` and `removeForeignKey` calls are still rejected. `removeIndex` with `unique` compiles now. RFC 0486's `schema-query-and-enum-options-name-their-keys` types other methods in the same file, and landed on this date in trails#12171. It changed `columnExists` and `indexExists`, and none of the signatures above.
