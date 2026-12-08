---
title: "Emit a declaration-merged interface for a component's generated slot methods"
status: draft
updated: 2026-12-08
rfc: "0281-view-component-gem-port"
cluster: vc-features
packages: ["trails-tsc"]
deps: ["view-component-slots", "view-component-build-views-sidecars"]
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC Design §4. `renders_one :header` generates `header` (a getter),
`withHeader` and `withHeaderContent` at run time, so `tsc` cannot see them.
`build-views` reads each `rendersOne` / `rendersMany` call in a component's
class body and emits a merged interface beside the component. This story is
designed after `view-component-slots` fixes the run-time shape.

## Acceptance criteria

- A `.tse` template calling `this.withHeader(...)` type-checks, and calling
  `this.withHedaer(...)` fails `tsc`.
- Polymorphic slots get one setter per type.
