---
title: "pg-table-remove-unique-constraint-drops-its-options"
status: in-progress
updated: 2026-12-28
rfc: "0469-active-record-silent-wrong-answers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11988
claim: "2026-12-28T14:18:44Z"
assignee: "0469-active-record-silent-wrong-answers-691b"
blocked-by: null
closed-reason: null
---

## Context

PostgreSQL's `Table#removeUniqueConstraint(options)`
(`packages/activerecord/lib/connection-adapters/postgresql/schema-definitions.ts:402`) takes
only an options object. Rails forwards every argument
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/postgresql/schema_definitions.rb:325`),
so `t.remove_unique_constraint :position, name: "x"` is valid there. In trails,
`t.removeUniqueConstraint("position", { name: "x" })` does not typecheck, and at runtime the
second argument, with its `name`, is dropped.

`trails-parity scaffold` writes that call when it translates such a migration (trails#11930).

## Acceptance criteria

- [ ] `Table#removeUniqueConstraint` accepts and forwards the column and the options, as Rails
      does, and the options-only form keeps working.
- [ ] A test in a `changeTable` block passes a column with `name` and removes that constraint.
