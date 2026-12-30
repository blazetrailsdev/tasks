---
title: "trails-tsc-self-named-association-resolves-to-top-level-model"
status: in-progress
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12050
claim: "2026-12-30T00:22:14Z"
assignee: "abstract-class-model-compiles-under-trails-tsc"
blocked-by: null
closed-reason: null
---

## Context

Without a constant table, `trails-tsc` types an association named after its own class as that class. `Admin::Author` with `this.belongsTo("author")` is typed `Author`, meaning itself, because `resolveAutoImports` (`packages/activerecord-cli/lib/type-virtualization/auto-import.ts`) skips every target name `collectNamesInScope` finds in the file, before `computeType` runs.

Rails tries the top-level constant first when the owner's demodulized name equals the class name (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/reflection.rb`, `_klass`: `compute_class("::#{class_name}") rescue NameError`). The constant-table path already ports this as `_klass` in `packages/activerecord-cli/lib/type-virtualization/constant-table.ts`. Found in the review of trails#12034.

A plain `import type { Author }` would collide with the class in the file, so the target needs an `import("../author.js").Author` type, as `constantTableTargets` emits through `associationTargets`.

## Acceptance criteria

- With no constant table, an association whose class name equals its owner's class name resolves to the top-level model of that name when one exists, and to the owner itself otherwise.
- A test covers `admin/author.ts` with `belongsTo("author")` beside a top-level `author.ts`, in `trails-tsc` and the editor plugin.
