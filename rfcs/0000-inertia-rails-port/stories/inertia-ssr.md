---
title: "Port InertiaRails SSR renderer on vite-trails"
status: draft
updated: 2026-12-08
rfc: "0000-inertia-rails-port"
cluster: in-features
packages: ["inertia", "vite-trails"]
deps: ["inertia-renderer", "inertia-test-helpers"]
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC Design §3. `vendor/inertia_rails/v3.24.0/lib/inertia_rails/ssr.rb`, `ssr_renderer.rb`. The dev-server probe asks vite-trails; the `tmp/rails-vite.json` arm is PERMANENT (§8). Owns `ssr_spec.rb` (57).

## Acceptance criteria

- `ssr_spec.rb` passes or carries `PERMANENT-SKIP:` for the rails_vite arm.
- With SSR enabled, the root view embeds the SSR server's head and body.
