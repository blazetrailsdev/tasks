---
title: "through-without-source-is-typed-from-the-source-reflection"
status: in-progress
updated: 2026-12-29
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12023
claim: "2026-12-29T15:05:05Z"
assignee: "abstract-class-receiver-for-class-macros-callbacks-and-reflection"
blocked-by: null
closed-reason: null
---

## Context

`constantTableTargets` (`packages/activerecord-cli/lib/type-virtualization/constant-table.ts:112-121`, trails#12011) types a `through:` association from its `source`. With no `source` and no `className` it sets no target, and with `sourceType` and no `className` it sets none either. `resolveTarget` (`synthesize.ts:834-847`) then guesses the class from the association's name, so `hasMany("authors", { through: "authorships" })` is right only when the source's class happens to be `Author`.

Rails asks the source reflection:

- `source_reflection_names` is `options[:source] ? [options[:source]] : [name.to_s.singularize, name].uniq` (`activerecord/lib/active_record/reflection.rb:1122-1124`), and `source_reflection_name` picks the one the through class declares, raising when both exist (`:1126-1144`).
- `ThroughReflection#derive_class_name` is `options[:source_type] || source_reflection.class_name` (`:1239-1242`).

`resolveThroughTarget` (`resolve-target.ts:20-53`) already follows these rules, but only `packages/activerecord/scripts/materialize-model-declares.ts:293` calls it. `trails-tsc-resolve-through-source-across-files` covers the related gap where no constant table exists and `source` is given.

No CI check type-checks a `through:` that leads back to its own class without a `className`. It was checked by hand for trails#12011: comparing the source's type with `AssociationProxy` or `CollectionProxy` made it circular (TS2502), which is why the target is `NonNullable<Awaited<Model["source"]>>`.

## Converged shape

With no `className`, the target is `sourceType` when given (resolved as a class name), else the class of the first of `[singular name, name]` that the through model declares, or of `source` when given.

## Acceptance criteria

- With a constant table, `hasMany("authors", { through: "authorships" })` whose source has `className: "User"` is typed as `User`, with a test.
- `sourceType` with no `className` is typed as that class, with a test.
- A real type check, not a text match, covers a `through:` that leads back to its own class without a `className`.
