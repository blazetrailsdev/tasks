---
title: "Port ViewComponent::Engine: configs, autoload paths and eager compile at boot"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-core
packages: ["view-component", "trailties"]
deps: [view-component-compiler, view-component-build-views-sidecars]
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/view_component/v4.25.0/lib/view_component/engine.rb:9-165`: `set_configs` (`:16-31`),
`enable_instrumentation` (`:33-40`), `set_autoload_paths` (`:42-49`),
`serializable` (`:86-91`), `eager_load_actions` (`:93-110`), compiler
mode (`:113-`). The propshaft initializer (`:51-84`) is out of scope
(RFC §5). `eager_load_actions` awaits every
`Base.descendants`' `__vcCompile` in an `after_initialize` hook (RFC
Design §2 item 4); `CacheDigest.precompute!` is reached once
`view-component-cacheable` lands.

## Acceptance criteria

- A trails app that imports `@blazetrails/view-component` gets
  `config.viewComponent`, autoloads `app/components` through Zeitwerk,
  and with `eagerLoad` compiles every component before its first request.
- The propshaft initializer has a `PERMANENT` unported row.
