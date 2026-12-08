---
title: "Port ViewComponent::Template and CompileCache onto precompiled template modules"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-core
packages: ["view-component", "actionview"]
deps: ["view-component-base-rendering", "view-component-build-views-sidecars"]
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC Design §2 item 2. **Blocked on RFC Open question 1.**
`vendor/view_component/v4.25.0/lib/view_component/template.rb:18-242`: `Template::File`, `InlineCall` and `Inherited`
(`Template::Inline`, `:76-108`, is `view-component-inline-template`), with `compile_to_component` at `:156-168` and `call_method_name`
/ `safe_method_name` at `:196-204`. `compile_cache.rb:13-98`. The `class_eval`
in `compile_to_component` becomes loading the module `build-views` emitted,
through actionview's `rbFLoad`-shaped `import()`, and seating its export at
`callMethodName` / `safeMethodName`. That site carries
`@missingRailsCall class_eval — PERMANENT`, citing
packages/actionview/CLAUDE.md, "Templates are precompiled".

## Acceptance criteria

- `compileToComponent` seats a loaded module's function under both method
  names, and a missing module raises `LoadError`.
- `CompileCache` registers, answers `isCompiled` and invalidates.
