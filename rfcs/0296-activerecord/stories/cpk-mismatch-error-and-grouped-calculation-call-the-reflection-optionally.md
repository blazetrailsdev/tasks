---
title: "CompositePrimaryKeyMismatchError and grouped calculation call the reflection as Rails does, not through ?.()"
status: draft
updated: 2026-12-26
rfc: "0296-activerecord"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#11887 renamed `belongsTo()` / `hasOne()` to `isBelongsTo()` / `isHasOne()` on `Reflection`. Two callers kept the old names, typechecked, and broke nine CI lanes, because each calls the reflection through `?.()` on a type that does not name the real class. Rails calls it plainly in both.

- `CompositePrimaryKeyMismatchError` (`packages/activerecord/lib/associations/errors.ts:289-335`) takes a hand-written interface whose members are all optional, and a `reflectionPrimaryKey` helper Rails does not have. It falls back to the generic message when any member is absent. Rails tests only `if reflection`, then `reflection.has_one? || reflection.collection?`, with the two `super` calls inline (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/associations/errors.rb:190-200`).
- `executeGroupedCalculation` (`packages/activerecord/lib/relation/calculations.ts:916-920`) holds `association: any`, from `_reflectOnAssociation?.(...)` typed to return `any` (`:120`). Rails: `associated = association && association.belongs_to?` (`relation/calculations.rb:533`).

`optional-call-where-rails-calls-unconditionally-is-unmeasured` is the gate for this shape. This story converges these two sites.

## Acceptance criteria

- The error takes the reflection class itself (a type-only import), calls `isHasOne()` and `isCollection()` plainly, and has Rails' two `super` arms inline. `CompositePrimaryKeyMismatchReflection` and `reflectionPrimaryKey` are gone.
- `_reflectOnAssociation` in `CalculationRelation` returns the reflection type or null, is not optional, and `association` is not `any`.
- `test/cases/associations/errors.trails.test.ts` builds its reflections from canonical models (`CpkBrokenBook`, `CpkBrokenOrder`), not object literals.
- Renaming `isHasOne` or `isBelongsTo` on `Reflection` makes `pnpm typecheck` fail at both sites.
