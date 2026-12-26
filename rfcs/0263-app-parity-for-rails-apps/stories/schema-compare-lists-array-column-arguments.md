---
title: "Schema surface: list a column call whose arguments are arrays"
status: in-progress
updated: 2026-12-26
rfc: "0263-app-parity-for-rails-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11891
claim: "2026-12-26T17:33:06Z"
assignee: "app-parity-first-npm-release"
blocked-by: null
closed-reason: null
---

## Context

`packages/app-parity/lib/schema.ts` `addTableStatement` (trails#11880) decides whether
it can read a `t.*` call with `args.every(isLiteral)`, and `isLiteral` accepts an array
of strings. The column and `references` arms then loop over `names`, which keeps only
the string arguments. So `t.string ["x", "y"]`, `t.string []` and `t.references ["o"]`
emit no item at all: the statement is missing from the report, not listed as unread.

Only `index` takes an array in a dump (`index_parts`,
`vendor/rails/v8.1.4.1/activerecord/lib/active_record/schema_dumper.rb`). A column
method takes names as separate arguments
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/schema_definitions.rb`,
`define_column_methods`: `def #{column_type}(*names, **options)`), so no dumper writes
these forms; a hand-edited `db/schema.rb` can.

## Acceptance criteria

- [ ] The column, `references` / `belongs_to`, `primary_key` and `foreign_key` arms
      require every argument to be a string; an array is accepted only by `index`.
- [ ] A call that does not meet that is listed through `addOther` with its arguments.
- [ ] A test covers `t.string ["x", "y"]`, `t.string []` and `t.references ["o"]`, and
      fails on the current code.
