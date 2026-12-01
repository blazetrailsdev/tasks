---
title: "actionpack's rendering modules reach super without the carrier"
status: draft
updated: 2026-12-01
rfc: "0000-finish-deleting-the-ruby-compat-module-carrier"
cluster: no-ruling
packages: [actionpack]
deps: []
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

13 `new Module(` and 15 `superMethod(` sites remain in `packages/actionpack/lib`:

- `abstract-controller/rendering.ts:150`, `abstract-controller/collector.ts:11`, `abstract-controller/helpers.ts:232,246`
- `action-controller/metal/renderers.ts:94,118`, `metal/rendering.ts:202,214`, `api/api-rendering.ts:13`
- `action-dispatch/testing/integration.ts:131,598`, `testing/assertions/routing.ts:359,429`

The rendering modules call `super` into each other (`ApiRendering#render_to_body` → `Renderers` → `Rendering`), so a plain module's copied method outranks a carrier link and they have to convert together (CLAUDE.md § "A module method's `super` is inlined the same way").

## Acceptance criteria

- [ ] No `new Module(` or `superMethod(` is left in `packages/actionpack/lib`.
- [ ] Each module method whose Rails body calls `super` is inlined into each including class with `@inlinedFrom` tags where the includers are a closed set, or keeps its body in the module file and calls `rbCallSuper` where application code includes it.
- [ ] `pnpm parity:api:inlined`, `parity:api:calls` and `parity:api:calls:args` stay green with no new baseline row.
- [ ] `pnpm parity:modules:tighten` lowers actionpack's marks to 0.

## Notes

Over one PR's ceiling. Split by chain: rendering (`Rendering`, `Renderers`, `ApiRendering`, `Collector`), helpers, then the two testing modules; register the splits as stories in this RFC.
