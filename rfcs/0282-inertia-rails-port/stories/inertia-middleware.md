---
title: "Port InertiaRails::Middleware"
status: in-progress
updated: 2026-12-26
rfc: "0282-inertia-rails-port"
cluster: in-core
packages: ["inertia", "actionpack", "activerecord"]
deps: ["inertia-controller", "inertia-test-dummy-app"]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11896
claim: "2026-12-26T18:40:19Z"
assignee: "inertia-controller"
blocked-by: null
closed-reason: null
---

## Context

RFC Design §2. `vendor/inertia_rails/v3.24.0/lib/inertia_rails/middleware.rb`: version-mismatch 409 with `X-Inertia-Location`, 302→303 for PUT/PATCH/DELETE, flash keep on empty responses, and the precognition `ActiveRecord::Base.while_preventing_writes` guard (`:22`, `:195`). Also the engine's `configure_rails_initialization` initializer for `Middleware`. `config.version` defaults to the vite-trails manifest digest when vite-trails is loaded. Owns `middleware_spec.rb` (37). Ports the `spec/dummy` controllers and routes these examples hit into `packages/inertia/test/dummy` (RFC §1).

## Acceptance criteria

- `middleware_spec.rb` (37) passes.
- A stale `X-Inertia-Version` gets a 409 with `X-Inertia-Location`.
