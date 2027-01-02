---
title: "trails-tsc keeps the type argument of a generic superclass in a kept reader"
status: in-progress
updated: 2027-01-02
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12222
claim: "2027-01-02T15:52:14Z"
assignee: "rfc-0472-finish-in-one-pr"
blocked-by: null
closed-reason: null
---

## Context

trails-tsc types an attribute's kept reader as `InstanceType<typeof W>["g"]` (`packages/activerecord-cli/lib/type-virtualization/synthesize.ts:136-138`), from the superclass's name only. Where the superclass is generic, the type argument is lost and the index gives `unknown`.

With `class W<T>` that writes `get g(): T`, and `K extends W<string>` with `attribute("g", "string")` or a `g` column, `K` fails with TS2415 and TS2430, and `new K().g` is `unknown`.

Rails keeps the superclass's reader: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods.rb:165-179` does not define an attribute method that a superclass defines. So the type is the one `W<string>` gives, `string`.

The converged shape indexes the heritage type as the class writes it, `W<string>["g"]`. The same expression is used for a default `id` (`synthesize.ts`, `renderPrimaryKey`) and an inherited `belongsTo` (`renderInheritedBelongsTo`). Check both.

Found in the review of trails#12211.

## Acceptance criteria

- `new K().g` is `string` for `K extends W<string>` where `W<T>` writes `get g(): T`, with an `attribute` call and with a column.
- `K` compiles with no error, and the writer is typed by `K`'s own call.
- The compile test "defines the reader and the writer that no superclass does" in `packages/activerecord-cli/test/tsc-wrapper/cli.test.ts` covers a generic superclass.
