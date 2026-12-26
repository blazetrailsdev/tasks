---
title: "Port InertiaRails::MetaTag, MetaTagBuilder and Controller#inertia_meta"
status: in-progress
updated: 2026-12-26
rfc: "0282-inertia-rails-port"
cluster: in-features
packages: ["inertia", "actionview"]
deps: ["inertia-renderer", "inertia-ssr", "inertia-test-dummy-app"]
deps-rfc: []
est-loc: 700
priority: null
pr: trails#11896
claim: "2026-12-26T18:40:19Z"
assignee: "inertia-controller"
blocked-by: null
closed-reason: null
---

## Context

RFC Design §2. `vendor/inertia_rails/v3.24.0/lib/inertia_rails/meta_tag.rb`, `meta_tag_builder.rb` (replacing the renderer's seam), and `Controller#inertia_meta`. Owns `meta_tag_spec.rb` and `meta_tag_rendering_spec.rb` (52). The latter's SSR-enabled context needs `inertia-ssr`. Ports the `spec/dummy` controllers and routes these examples hit into `packages/inertia/test/dummy` (RFC §1).

## Acceptance criteria

- Both spec files pass.
