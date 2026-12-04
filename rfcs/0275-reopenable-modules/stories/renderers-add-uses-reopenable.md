---
title: "renderers-add-uses-reopenable"
status: blocked
updated: 2026-12-04
rfc: "0275-reopenable-modules"
cluster: null
packages: []
deps:
  - ruby-compat-reopenable-module-mark
  - ruby-compat-define-method-writes-through-to-includers
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: "waiting on trails#11101 (Renderers plain-object conversion, still open) and an operator ruling amending RFC 0275 Non-goals for Renderers.add"
closed-reason: null
---

## Context

trails#11101 converted `ActionController::Renderers` / `Renderers::All` (`vendor/rails/v8.0.5.2/actionpack/lib/action_controller/metal/renderers.rb:21-81`) to a plain-object module under RFC 0266 Q2 option B ("fix the set before the include"). Review found that this breaks turbo. turbo-rails adds `turbo_stream` in its `turbo.renderer` initializer (`lib/turbo/engine.rb:81`; ported at `packages/turbo/lib/engine.ts:168-176`). That runs after `packages/actionpack/lib/action-controller/base.ts:749` includes `Renderers::All` into `Base`. turbo depends on actionpack, so its renderer cannot be added before the include.

With `Renderers` plain:

- `Base.prototype._render_with_renderer_turboStream` is undefined, so `packages/turbo/test/engine.trails.test.ts` ("renders turbo_stream: html with the turbo_stream content type") fails.
- Because `All`'s `included` block shares `RENDERERS` by reference (`renderers.rb:41`), a late key reaches `_renderers`, and `_renderToBodyWithRenderer`'s `send` raises `NoMethodError`.

Ruby's includers share the module's method table (`rb_include_module`, `vendor/ruby/v3.3.11/class.c:1179`), so `define_method` in `Renderers.add` reaches `Base` in Rails. This is the gem-reopen case RFC 0275 exists for. Its Non-goals list keeps `Renderers.add` under "fix the set before the include", which turbo shows cannot hold. The operator ruled on 2026-12-04 that `Renderers` is reopenable (README Non-goals amended). trails#11101 was closed without merging, so this story also carries the plain-object conversion.

## Acceptance criteria

- `Renderers` carries the `reopenable` mark, and `Renderers.add` defines through `rbModDefineMethod`, which writes through to `Base` / `API` / any includer.
- `Renderers`, `All`, `ActionController::Rendering` and `ApiRendering` are plain-object modules with `rbCallSuper` (the shape trails#11101 proposed; that PR closed unmerged, so the conversion lands here).
- `packages/turbo/test/engine.trails.test.ts` and `streams-controller.test.ts` pass, and a renderers test pins that a renderer added after the include renders on an existing controller.
