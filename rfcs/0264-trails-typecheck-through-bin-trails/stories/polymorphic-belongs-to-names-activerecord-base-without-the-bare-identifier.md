---
title: "type-virtualization: a polymorphic belongs_to names activerecord's Base without the bare identifier"
status: in-progress
updated: 2026-12-03
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11042
claim: "2026-12-03T11:11:45Z"
assignee: "materialize-model-declares-drift-over-test-models"
blocked-by: null
closed-reason: null
---

## Context

Left open by trails#11017.

A polymorphic `belongs_to` has no single target class, so the synthesized
reader is typed as activerecord's `Base`: `renderSingularAssoc`
(`packages/activerecord-cli/lib/type-virtualization/synthesize.ts:478-480`)
writes the bare identifier `Base`. `resolveAutoImports`
(`packages/activerecord-cli/lib/type-virtualization/auto-import.ts:26-29`) adds
`import type { Base } from "@blazetrails/activerecord"` when the file does not
already name `Base`.

A file can also hold an association whose target is an app model named `Base`
(`belongsTo("base")`, or `{ className: "Base" }`). Both readers are then
rendered with the identifier `Base`, and one import cannot be right for both:
`neededNames.delete("Base")` drops the app model's import, so its reader is
typed as activerecord's `Base`. The same wrong type results when the file
already has some other `Base` in scope, because the auto-import is skipped.

Rails resolves a polymorphic target per record through `polymorphic_class_for`
(`vendor/rails/v8.0.5.2/activerecord/lib/active_record/associations/belongs_to_polymorphic_association.rb`);
the static type here is its upper bound, `ActiveRecord::Base`
(`vendor/rails/v8.0.5.2/activerecord/lib/active_record/base.rb:282`), whatever
else the file calls `Base`.

## Acceptance criteria

- A polymorphic `belongsTo` reader names activerecord's `Base` without relying
  on the identifier `Base` being free in the file: an aliased import, or
  `import("@blazetrails/activerecord").Base` as the scoped-schema interface
  already writes it (`virtualize.ts`, `RelationScopes<T extends import(...)>`).
- A test with a polymorphic `belongsTo` and a `belongsTo("base")` to an app
  model named `Base` in one file asserts each reader gets its own type.
