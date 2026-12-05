---
title: "abstract-controller-rendering-drops-the-carrier"
status: in-progress
updated: 2026-12-05
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: null
packages: []
deps:
  - actionview-rendering-layouts-and-lookup-accessors-drop-the-carrier
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11136
claim: "2026-12-05T04:02:44Z"
assignee: "abstract-controller-rendering-drops-the-carrier"
blocked-by: null
closed-reason: null
---

## Context

RFC 0275's `renderers-add-uses-reopenable` converts `Renderers`, `Renderers::All`, `ActionController::Rendering` and `ApiRendering` to plain-object modules. `AbstractController::Rendering` (`packages/actionpack/lib/abstract-controller/rendering.ts`, `vendor/rails/v8.0.5.2/actionpack/lib/abstract_controller/rendering.rb`) stays a `new Module` carrier: in `Base::MODULES` it sits below `ActionView::Rendering` and `ActionView::Layouts` (`packages/actionview/lib/rendering.ts:318`, `layouts.ts:254`), which are still carriers and override `_normalizeArgs`, `_processFormat` and `_normalizeOptions`. A plain module's copies outrank every carrier, so converting it first would hide ActionView's overrides. `packages/actionpack/test/action-controller/base-render-action.trails.test.ts` also redefines `_processFormat` on it after the include, and reads it through `instanceMethod` / `superMethod`.

## Acceptance criteria

- After `actionview-rendering-layouts-and-lookup-accessors-drop-the-carrier` lands, `AbstractController::Rendering` is a plain-object module (`extend(Rendering, Concern)`, `include(Rendering, ViewPaths)`).
- `base-render-action.trails.test.ts` defines its `_processFormat` override before the include, reading super through `rbCallSuper`.
- No `new Module` remains in `abstract-controller/rendering.ts`; `pnpm parity:modules:tighten` lowers actionpack.
- `packages/actionview/test/actionpack/abstract/abstract-controller.test.ts` `RenderingController#render` (trails#11128 reads `render` off the parent prototype because the carrier seats nothing) is converted to `rbCallSuper(this, RenderingController.prototype.render, options)`; otherwise it throws once the carrier is gone.
