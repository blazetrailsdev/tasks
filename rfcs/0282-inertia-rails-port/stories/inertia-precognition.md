---
title: "Port InertiaRails::Precognition"
status: draft
updated: 2026-12-08
rfc: "0282-inertia-rails-port"
cluster: in-features
packages: ["inertia", "activerecord"]
deps: ["inertia-middleware", "inertia-renderer", "inertia-test-dummy-app"]
deps-rfc: []
est-loc: 550
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC Design §3. `vendor/inertia_rails/v3.24.0/lib/inertia_rails/precognition.rb` and the dummy `inertia_precognition_test_controller.rb`. Owns `precognition_spec.rb` (43). Ports the `spec/dummy` controllers and routes these examples hit into `packages/inertia/test/dummy` (RFC §1).

## Acceptance criteria

- `precognition_spec.rb` (43) passes, including the write-prevention examples.
