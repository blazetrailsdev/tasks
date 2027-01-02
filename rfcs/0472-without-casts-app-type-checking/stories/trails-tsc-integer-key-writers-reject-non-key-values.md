---
title: "trails-tsc lets an integer foreign key take a boolean, a date or an array"
status: in-progress
updated: 2027-01-02
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12211
claim: "2027-01-02T10:31:35Z"
assignee: "trails-tsc-integer-key-writers-reject-non-key-values"
blocked-by: null
closed-reason: null
---

## Context

Left open by trails#12194, which widened `PrimaryKeyScalar`
(`packages/activerecord/lib/base.ts:283`) to every type of `ATTRIBUTE_TYPE_MAP`, so that a
model with a `date`, `boolean`, `binary` or other non-integer primary key type-checks.

The reader of an integer foreign key stays `KEY_TYPE`
(`string | number | bigint | null | undefined`), but its writer is `PrimaryKeyValue`
(`packages/activerecord-cli/lib/type-virtualization/synthesize.ts:464` for a schema column,
`:808` for an `attribute` call). So `book.author_id = true`, a `Temporal.PlainDate`, a
`Uint8Array` and an array all type-check on an integer column. Before trails#12194 the
boolean was an error.

Rails casts the value with the column's type: `cast_value` in
`vendor/rails/v8.1.4.1/activemodel/lib/active_model/type/integer.rb:112` is
`value.to_i rescue nil`, so a value with no `to_i`, such as an Array or a Date, is stored as
`nil` with no error, and `true` is stored as 1 (`type/helpers/numeric.rb:22`). The type is the only thing that can report the mistake.

The writer is wide because `book.author_id = author.id` has to compile when the key of
`author` has no declared type: `Base#id` is then `PrimaryKeyValue` (`base.ts:1435`).
Narrowing the writer alone breaks that assignment. The type to fix is the `id` that a model
with an unknown key reads.

## Acceptance criteria

- [ ] The writer of an integer foreign key, and of a named primary key of the default type,
      rejects a boolean, a date, a `Uint8Array` and an array.
- [ ] `book.author_id = author.id` compiles with no cast when `author`'s key is the default
      one, with or without a generated `id`.
- [ ] A model and a composite-key model for each type of `ATTRIBUTE_TYPE_MAP` still compile
      against the real `Base#id`, as the test added in trails#12194 checks.
- [ ] `packages/activerecord/dx-tests/virtualized/macros.test-d.ts` covers the accepted and
      the rejected assignments, and `pnpm examples:typecheck` passes with no new cast.
