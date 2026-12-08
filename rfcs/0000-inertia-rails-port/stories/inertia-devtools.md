---
title: "Port InertiaRails::Devtools recorder, store and entries controller"
status: draft
updated: 2026-12-08
rfc: "0000-inertia-rails-port"
cluster: in-features
packages: ["inertia"]
deps: ["inertia-middleware"]
deps-rfc: []
est-loc: 750
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC Design §3. `vendor/inertia_rails/v3.24.0/lib/inertia_rails/devtools.rb`, `devtools/{config,middleware,collector,recorder,body_capture,entry_builder,entry_store}.rb`, `app/controllers/inertia_rails/devtools/entries_controller.rb`. Owns `spec/inertia/devtools/{config,entry_store}_spec.rb` (7). `devtools_spec.rb` is owned by `inertia-devtools-test`.

## Acceptance criteria

- In development, Inertia responses are recorded and served by the entries controller.
- `config_spec.rb` and `entry_store_spec.rb` pass.
