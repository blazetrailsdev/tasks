---
title: "type-virtualization: the playground and materialize-model-declares read models by declaration (~120 LOC)"
status: in-progress
updated: 2026-12-02
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11017
claim: "2026-12-02T16:50:57Z"
assignee: "walk-drops-the-base-names-fallback"
blocked-by: null
closed-reason: null
---

## Context

Left open by `walk-reads-models-by-declaration-inside-a-file` (trails#11017).

Only a descendant of `ActiveRecord::Base` is a model
(`vendor/rails/v8.0.5.2/activerecord/lib/active_record/base.rb:282`).
trails#11017 made `walk()`
(`packages/activerecord-cli/lib/type-virtualization/walker.ts`) require an
`isModelClass` from its caller and deleted its `baseNames` name test. Two
callers still build that predicate from names rather than declarations:

- The playground: `modelClasses`
  (`packages/website/playground/src/host/type-check.ts`) reads `extends`
  clauses with a regex, takes the last dotted segment as the parent's name and
  grows the set from the name `Base`. A model rooted through a re-export, or a
  non-model class extending some other `Base`, is misread.
- `collectModelClassNodes`
  (`packages/activerecord/scripts/materialize-model-declares.ts:308`) roots at
  the identifier `Base`.

`appModelsPlugin` (`packages/activerecord-cli/lib/ts-plugin.ts`) already
resolves parents through a `files` map with no checker (`readModule`,
`parentsOf`), which is what the playground has.

## Acceptance criteria

- The playground takes its model classes from `appModelsPlugin`'s resolver,
  not from a regex over `extends`.
- `collectModelClassNodes` resolves the root to activerecord's `Base` by its
  import, not by the name.
