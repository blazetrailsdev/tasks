---
title: "Port InertiaRails::Renderer, the inertia renderer, mapper and root view"
status: in-progress
updated: 2026-12-26
rfc: "0282-inertia-rails-port"
cluster: in-core
packages: ["inertia", "actionpack", "actionview"]
deps: ["inertia-controller", "inertia-props-resolver"]
deps-rfc: []
est-loc: 550
priority: null
pr: trails#11896
claim: "2026-12-26T18:40:19Z"
assignee: "inertia-controller"
blocked-by: null
closed-reason: null
---

## Context

RFC Design §2. `vendor/inertia_rails/v3.24.0/lib/inertia_rails/renderer.rb`, `extensions/mapper.rb` (the `inertia` route helper), `app/views/inertia.html.erb` → `inertia.html.tse`, `app/controllers/inertia_rails/static_controller.rb`, and the engine's `renderer` and `mapper` initializers. Create the `SSRRenderer`, `MetaTagBuilder` and `Devtools` seams in their final files: `SSRRenderer#render` returns `nil`, the builder is empty, and `Devtools.recorder` returns `nil`. Their owners fill them in. Specs are owned by the `inertia-rendering-test-*` and `inertia-request-response-test` stories.

## Acceptance criteria

- In a scratch test, `render({ inertia: 'X', props })` returns JSON on `X-Inertia` requests and HTML with the embedded page otherwise.
- `inertia 'path' => 'Component'` routes render via StaticController.
