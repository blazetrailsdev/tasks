---
title: "Port InertiaRails::Middleware"
status: draft
updated: 2026-12-08
rfc: "0000-inertia-rails-port"
cluster: in-core
packages: ["inertia", "actionpack"]
deps: ["inertia-renderer"]
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC Design §2. `vendor/inertia_rails/v3.24.0/lib/inertia_rails/middleware.rb`: version-mismatch 409 with `X-Inertia-Location`, 302→303 for PUT/PATCH/DELETE, flash keep on empty responses. `config.version` defaults to the vite-trails manifest digest when vite-trails is loaded. Owns `middleware_spec.rb` (34).

## Acceptance criteria

- `middleware_spec.rb` passes.
- A stale `X-Inertia-Version` gets a 409 with `X-Inertia-Location`.
