---
title: "Port InertiaRails::Devtools recorder, store and entries controller"
status: in-progress
updated: 2026-12-26
rfc: "0282-inertia-rails-port"
cluster: in-features
packages: ["inertia"]
deps: ["inertia-middleware", "inertia-renderer"]
deps-rfc: []
est-loc: 750
priority: null
pr: trails#11896
claim: "2026-12-26T18:40:19Z"
assignee: "inertia-controller"
blocked-by: null
closed-reason: null
---

## Context

RFC Design §3. `vendor/inertia_rails/v3.24.0/lib/inertia_rails/devtools.rb`, `devtools/{config,middleware,collector,recorder,body_capture,entry_builder,entry_store}.rb` (replacing the renderer's `Devtools` seam), `app/controllers/inertia_rails/devtools/entries_controller.rb`, and the engine's `Devtools::Middleware` insertion and devtools routes. Owns `devtools/{config,entry_store}_spec.rb` (7). `devtools_spec.rb` is owned by `inertia-devtools-test`.

## Acceptance criteria

- `config_spec.rb` and `entry_store_spec.rb` pass.
- In development, Inertia responses are recorded and served by the entries controller.
