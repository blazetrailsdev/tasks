---
title: "trails-tsc types enum and serialize over a declared property when no schema is known"
status: in-progress
updated: 2027-01-02
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#12222
claim: "2027-01-02T15:52:14Z"
assignee: "rfc-0472-finish-in-one-pr"
blocked-by: null
closed-reason: null
---

## Context

trails-tsc types `enum` and `serialize` by decorating a column or an `attribute` call (`packages/activerecord-cli/lib/type-virtualization/synthesize.ts`, `decorateAttributes` and `renderSchemaColumnDeclares`). Where it knows neither, it generates no member.

With `declare st: number` in `W` and only `enum("st", { x: 1, y: 2 })` in `K extends W`, in an app whose schema trails-tsc does not read, `new K().st` stays `number` and nothing is reported. `serialize("st")` is the same.

In Rails the subclass's decoration always applies (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/enum.rb:239-251`, `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/serialization.rb:205-214`, `vendor/rails/v8.1.4.1/activemodel/lib/active_model/attribute_registration.rb:81-89`). An enum with no column and no `attribute` call raises at `enum.rb:244-248`, so the column exists and only trails-tsc does not know it.

The converged shape decorates the `declare`d type: the enum's keys for `enum`, and `unknown` for `serialize`.

Found in the review of trails#12211.

## Acceptance criteria

- With no known schema, `new K().st` is `"x" | "y"` for the `enum` case above and `unknown` for the `serialize` case.
- It holds in trails-tsc and in the editor.
- A compile test with no schema covers both macros, with the call in `K` and in an abstract class between `W` and `K`.
