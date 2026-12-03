---
title: "materialize-model-declares: hoisting import() types must not collapse activerecord's Base onto an in-scope Base"
status: in-progress
updated: 2026-12-03
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11049
claim: "2026-12-03T14:43:51Z"
assignee: "materialize-hoist-keeps-activerecord-base-distinct"
blocked-by: null
closed-reason: null
---

## Context

Found in trails#11042. Polymorphic and unknown-target readers are now typed
`import("@blazetrails/activerecord").Base` (`AR_BASE`,
`packages/activerecord-cli/lib/type-virtualization/synthesize.ts`), so they no
longer rely on the bare identifier `Base`. `hoistInlineImports` in
`packages/activerecord/scripts/materialize-model-declares.ts` undoes that: when
the file already has some `Base` in scope (`inScope.has(sym)`), it rewrites
`import("@blazetrails/activerecord").Base` to the bare `Base`, which may be an
app model. `resolve-target.ts:60` (`targetClassOf`) also still returns a bare
`"Base"` for a polymorphic target.

The upper bound is `ActiveRecord::Base`
(`vendor/rails/v8.0.5.2/activerecord/lib/active_record/base.rb:282`).

## Acceptance criteria

- `hoistInlineImports` rewrites `import(mod).X` to bare `X` only when the
  in-scope `X` comes from `mod`; otherwise it keeps the inline import or adds an
  aliased import.
- A test has a file that imports an app `Base` and gets a polymorphic reader;
  the materialized reader still names activerecord's `Base`.
