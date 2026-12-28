---
title: "Schema statements beyond removeIndex raise ArgumentError on an extra positional argument, as Ruby does"
status: in-progress
updated: 2026-12-28
rfc: "0469-active-record-silent-wrong-answers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11988
claim: "2026-12-28T14:18:44Z"
assignee: "0469-active-record-silent-wrong-answers-691b"
blocked-by: null
closed-reason: null
---

## Context

trails#11811 made `removeIndex`, `addForeignKey` and `addCheckConstraint` raise Ruby's arity
`ArgumentError` on an extra positional argument, on every adapter and in
`migration/compatibility.ts`. Their siblings still accept one silently. A JS call drops an extra
argument, and a string in the options slot is spread into the options hash, where Ruby raises
`wrong number of arguments (given 3, expected 2)` before any SQL runs.

Not checked in `packages/activerecord/lib/connection-adapters/abstract/schema-statements.ts`
(line on main at e8d3eebf5a) against
`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/schema_statements.rb`:

| trails                                             | Rails                                                                             |
| -------------------------------------------------- | --------------------------------------------------------------------------------- |
| `addColumn` :295                                   | :655 `(table_name, column_name, type, **options)`                                 |
| `removeColumn` :308 (checks only a missing column) | :718 `(table_name, column_name, type = nil, **options)`                           |
| `addReference` :458                                | :1095 `(table_name, ref_name, **options)`                                         |
| `removeReference` :474                             | :1114 `(table_name, ref_name, foreign_key: false, polymorphic: false, **options)` |
| `removeForeignKey` :537                            | :1247 `(from_table, to_table = nil, **options)`                                   |
| `removeCheckConstraint` :595                       | :1357 `(table_name, expression = nil, if_exists: false, **options)`               |
| `addTimestamps` :619                               | :1492 `(table_name, **options)`                                                   |

The adapter overrides have the same gap: `postgresql/schema-statements.ts` `renameTable` :611,
`addColumn` :644, `changeColumn` :661 (Rails `postgresql/schema_statements.rb:456`, `:482`,
`:488`), and `sqlite3/schema-statements.ts` `removeForeignKey` :134, `removeCheckConstraint` :204
(Rails `sqlite3/schema_statements.rb:65`, `:103`).

`Migration#removeColumn` :448, `#removeForeignKey` :578 and `#removeCheckConstraint` :607 in
`packages/activerecord/lib/migration.ts` also drop the extra argument before it reaches the
adapter. Rails forwards every argument through `method_missing`.

`remove-column-arity-guard-duplicated` (closed) was about sharing one guard between two files.
This story is about calls that Ruby rejects and trails accepts.

## Acceptance criteria

- Each method above raises Ruby's `ArgumentError` message and counts for an extra positional
  argument, through `checkArity` and `rbScanArgs` from `@blazetrails/ruby-compat`, as
  `removeIndex` does.
- The three `Migration` forwarders pass every argument on.
- `packages/activerecord/test/cases/migration/schema-statements-arity.trails.test.ts` covers each
  method on every adapter, and each new case fails before the change.
