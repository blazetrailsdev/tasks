---
title: "type-virtualization: walk() takes its model classes by declaration, not by the name Base"
status: in-progress
updated: 2026-12-02
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11017
claim: "2026-12-02T16:21:24Z"
assignee: "asjson-absent-root-honors-include-root-in-json"
blocked-by: null
closed-reason: null
---

## Context

Left open by trails#11010 (`models-plugin-reads-any-base-superclass-as-a-model`).

Only a descendant of `ActiveRecord::Base` is a model
(`vendor/rails/v8.0.5.2/activerecord/lib/active_record/base.rb:282`).
trails#11010 made the two file-level detections decide by declaration, and
gated `createArModelsPlugin` on the files they chose
(`modelFiles`, `packages/activerecord-cli/lib/tsc-wrapper/ar-models-plugin.ts`).
Inside a chosen file, `walk()`
(`packages/activerecord-cli/lib/type-virtualization/walker.ts`) still matches
by name: `extendsOneOf` accepts any identifier in `baseNames` (which always
holds `"Base"`), less the names `foreignBaseImports` finds imported from the
`NON_MODEL_PACKAGE` list. A model file that also declares
`class Plain extends Base` against a local or relatively imported non-model
`Base` gets `Plain` virtualized as a model. `missingTables`'s `rootNames`
default (`virtualize.ts`) and
`packages/activerecord/scripts/materialize-model-declares.ts:308` hold the same
name test.

## Acceptance criteria

- `walk()` treats a class as a model only when the caller's by-declaration
  result names it (the walker's class keys, or the plugin's resolved parents),
  and `foreignBaseImports` / `NON_MODEL_PACKAGE` are deleted.
- A test with a model and a non-model `extends Base` class in one file asserts
  only the model gets declarations.
