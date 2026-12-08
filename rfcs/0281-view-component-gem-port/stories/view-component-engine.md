---
title: "Port ViewComponent::Engine's configs, autoload paths, eager compile and dev reload"
status: draft
updated: 2026-12-08
rfc: "0281-view-component-gem-port"
cluster: vc-core
packages: ["view-component", "trailties"]
deps: ["view-component-compiler"]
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

`vendor/view_component/v4.25.0/lib/view_component/engine.rb:9-165`. This story owns:

- `set_configs` (`:16-31`);
- `enable_instrumentation` (`:33-40`);
- `set_autoload_paths` (`:42-49`);
- `eager_load_actions` (`:93-110`), the compile half only;
- `compiler mode` (`:113-115`);
- the `after_initialize` template watcher, reloader hook and
  `before_class_unload` invalidation (`:146-162`).

`eager_load_actions` awaits every `Base.descendants`' `__vcCompile` (RFC Design
§2 item 4). Other stories own the rest of the file:

- the `cache_digest` initializer (`:12-14`) and the `precompute!` call
  (`:103-105`): `view-component-cache-digest`;
- `serializable` (`:86-91`): `view-component-serializable`;
- the preview routes (`:120-137`): `view-component-previews`;
- the `_system_test_entrypoint` route (`:140-144`):
  `view-component-system-test-helpers`.

The propshaft initializer (`:51-84`) is out of scope (RFC §5).

## Acceptance criteria

- A trails app that imports `@blazetrails/view-component` gets
  `config.viewComponent`, autoloads `app/components` through Zeitwerk, and with
  `eagerLoad` compiles every component before its first request.
- In development, editing a sidecar recompiles the component on the next
  request.
- The propshaft initializer has a `PERMANENT` unported row.
