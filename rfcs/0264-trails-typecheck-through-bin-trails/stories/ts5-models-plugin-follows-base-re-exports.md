---
title: "ts-plugin: the TypeScript 5 models plugin follows a re-export to ActiveRecord Base"
status: in-progress
updated: 2026-12-02
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 90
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
(`vendor/rails/v8.0.5.2/activerecord/lib/active_record/base.rb:282`). The
checker walk that `bin/trails build` runs
(`collectBaseDescendants`, `packages/activerecord-cli/lib/type-virtualization/transitive-extends-walker.ts`)
decides that by declaration. The TypeScript 5 plugin has no checker:
`classesExtending` (`packages/activerecord-cli/lib/ts-plugin.ts`) reads the
superclass from the file's own import declaration, and accepts only a direct
import from `@blazetrails/activerecord` (`Base`, an alias of it, `ActiveRecord.Base`
or a namespace import).

So the two disagree on a re-export. With `app/models/base.ts` holding
`export { Base } from "@blazetrails/activerecord"` and a model doing
`import { Base } from "./base.js"`, the checker walk reads a model and the
editor plugin (and trails-tsc's `modelsPlugins`, which calls `appModelsPlugin`,
`packages/trails-tsc/lib/models-plugins.ts`) does not: the model gets no
attribute types in the editor, the views build or `bin/trails openapi`.

`appModelsPlugin` already holds every project file's text in `files`.

## Acceptance criteria

- `appModelsPlugin` follows a relative `export { X } from`, `export * from` and
  import-then-export chain through `files` to activerecord's `Base`, so a model
  rooted through an app file's re-export is in `plugin.models`.
- A test with a re-exporting `base.ts` asserts the model is virtualized, and
  that a re-export of another package's `Base` is not.
- The "known limit" paragraph this leaves behind in docs, if any, is removed.
