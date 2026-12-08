---
title: "Port InertiaRails SSR renderer on vite-trails"
status: draft
updated: 2026-12-08
rfc: "0282-inertia-rails-port"
cluster: in-features
packages: ["inertia", "vite-trails"]
deps: ["inertia-renderer", "inertia-test-dummy-app"]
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

RFC Design §3. `vendor/inertia_rails/v3.24.0/lib/inertia_rails/ssr.rb`, `ssr_renderer.rb` (replacing the renderer's seam). The dev-server probe asks vite-trails. The `tmp/rails-vite.json` arm is PERMANENT (§8). Owns `ssr_spec.rb` (57). Ports the `spec/dummy` controllers and routes these examples hit into `packages/inertia/test/dummy` (RFC §1).

## Acceptance criteria

- `ssr_spec.rb` passes, with the rails_vite arm marked `PERMANENT-SKIP:`.
- With SSR enabled, the root view embeds the SSR server's head and body.
