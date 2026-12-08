---
title: "Port InertiaRails::Renderer, the inertia renderer and root view"
status: draft
updated: 2026-12-08
rfc: "0000-inertia-rails-port"
cluster: in-core
packages: ["inertia", "actionpack", "actionview"]
deps: ["inertia-props-resolver"]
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

RFC Design §2. `vendor/inertia_rails/v3.24.0/lib/inertia_rails/renderer.rb`, `extensions/mapper.rb` (the `inertia` route helper), the `ActionController::Renderers` registration, `app/views/inertia.html.erb` → `inertia.html.tse`, `app/controllers/inertia_rails/static_controller.rb`.

## Acceptance criteria

- `render({ inertia: 'X', props })` returns JSON on `X-Inertia` requests and HTML with the embedded page otherwise.
- `inertia 'path' => 'Component'` routes render via StaticController.
