---
title: "schema-dumper-rescue-comment-is-valid-typescript"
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

`packages/activerecord/lib/schema-dumper.ts:327` (the `table()` rescue) writes
`# Could not dump table "x" because of following StandardError` and a second `#`
line into the dump. That is Rails' text
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/schema_dumper.rb:222-225`),
but `#` starts a comment in Ruby and not in TypeScript, so a `db/schema.ts` with
one table that could not be dumped does not parse. The dumper's other comments
(`header`, the virtual tables and enum notes) are already written with `//`.

Two readers are affected: `db:schema:load`, and the `schema` surface of
`trails-parity` (trails#11880), whose `parseSchemaDefinition`
(`packages/activerecord-cli/lib/tsc-wrapper/schema-ts-parser.ts`) does not check
parse diagnostics and so can misread the statements after the broken line.

`packages/activerecord/test/cases/adapters/postgresql/range.trails.test.ts:302` and
`packages/activerecord/test/cases/connection-adapters/abstract/schema-dumper.trails.test.ts:158`
assert the `#` form.

## Acceptance criteria

- [ ] The rescue in `table()` writes its two lines as `//` comments, with Rails'
      wording otherwise unchanged.
- [ ] A dump with a table that could not be dumped parses as TypeScript, with a
      test that fails on the current output.
- [ ] The tests that assert the `#` form, or that no such line is present, match
      the `//` form, so none of them passes vacuously.
- [ ] `parseSchemaDefinition` reports a `db/schema.ts` that has syntax errors
      and does not return a partial schema.
