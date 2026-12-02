---
title: "walk-drops-the-base-names-fallback"
status: draft
updated: 2026-12-02
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Left open by `walk-reads-models-by-declaration-inside-a-file`.

Only a descendant of `ActiveRecord::Base` is a model
(`vendor/rails/v8.0.5.2/activerecord/lib/active_record/base.rb:282`). Both
compiler plugins now hand `walk()`
(`packages/activerecord-cli/lib/type-virtualization/walker.ts`) an
`isModelClass` built from class keys (`createArModelsPlugin`'s `modelKeys`,
`packages/activerecord-cli/lib/tsc-wrapper/ar-models-plugin.ts`). Three callers
still decide by name:

- `walk()`'s fallback when no `isModelClass` is passed: `extendsOneOf` over
  `WalkOptions.baseNames`, default `["Base"]`. The 80-odd option-less
  `virtualize(src, file)` calls in
  `packages/activerecord-cli/test/type-virtualization/virtualize.trails.test.ts`
  ride it.
- The playground: `modelClasses`
  (`packages/website/playground/src/host/type-check.ts`) reads `extends`
  clauses with a regex and passes `baseNames` to `virtualize` and
  `resolveAutoImports`.
- `collectModelClassNodes`
  (`packages/activerecord/scripts/materialize-model-declares.ts:308`) roots at
  the identifier `Base`.

`appModelsPlugin` (`packages/activerecord-cli/lib/ts-plugin.ts`) already
resolves parents through a `files` map with no checker, which is what the
playground has.

## Acceptance criteria

- The playground takes its model classes from `appModelsPlugin` (or its
  resolver), not from a regex over `extends`.
- `WalkOptions.baseNames` and `extendsOneOf` are deleted; `walk()` requires the
  caller's by-declaration result, and the virtualize tests pass one.
- `collectModelClassNodes` resolves the root to activerecord's `Base` by its
  import, not by the name.
