---
title: "DebugExceptions and DebugView autoload under ActionDispatch before the sync buildStack reads them"
status: in-progress
updated: 2026-12-21
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11653
claim: "2026-12-21T03:50:53Z"
assignee: "debug-exceptions-autoload-before-sync-build-stack"
blocked-by: null
closed-reason: null
---

## Context

This is the prerequisite for `actionpack-loads-actionview-only-at-call-time`, found while attempting it in the bundle that became trails#11564.

`Trails::Application::DefaultMiddlewareStack#buildStack` (`packages/trailties/lib/application/default-middleware-stack.ts:62`) is synchronous and names `DebugExceptions` (`:120`). `debug-exceptions.ts:21` imports `DebugView`, and `debug-view.ts:9` declares `class DebugView extends Base`, where `Base` is ActionView's. Evaluating that module therefore loads actionview.

Rails loads both through synchronous `autoload` (`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch.rb:75-77`, `autoload_under "middleware"`). `debug_exceptions.rb:8` and `debug_view.rb:7-8` `require "action_view"` only when they are autoloaded, which happens when the stack is built at boot. `ActiveSupport::Autoload` in trails (`packages/activesupport/lib/dependencies/autoload.ts`) seats lazily but cannot load synchronously, so a sync read of `ActionDispatch.DebugExceptions` is `undefined` unless something has already loaded it.

Other module-eval edges with the same shape:

- `abstract-controller/rendering.ts:167` `include(Rendering, ViewPaths)` (Rails `abstract_controller.rb:22`, autoloaded).
- trailties' imports of the `@blazetrails/actionpack` root (`application/configuration.ts`, `application/default-middleware-stack.ts`, `application/finisher.ts`, `engine.ts`, `engine/configuration.ts`, `engine/lazy-route-set.ts`, `rack/logger.ts`, `trailties/action-dispatch.ts`). The root does `export * as ActionView` and imports `constants.generated.js`.

## Acceptance criteria

- [ ] A decided shape, recorded in docs/porting/constant-resolution.md, for a Rails-autoloaded constant whose file requires a heavier framework and that a synchronous boot-time body reads: for example, loading it in an awaited boot step before `buildStack`, following the `ActiveSupport.on_load` contract in packages/trailties/CLAUDE.md.
- [ ] `DebugExceptions` and `DebugView` are `ActionDispatch` autoloads under `middleware`, absent from `action-dispatch/index.ts`'s static exports, and `buildStack` reads them through that shape.
- [ ] `actionpack-loads-actionview-only-at-call-time` gets a `deps` edge to this story.
