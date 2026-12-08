---
title: "Port InertiaRails::Precognition"
status: draft
updated: 2026-12-08
rfc: "0000-inertia-rails-port"
cluster: in-features
packages: ["inertia"]
deps: ["inertia-controller", "inertia-test-helpers"]
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC Design §3. `vendor/inertia_rails/v3.24.0/lib/inertia_rails/precognition.rb` and the dummy `inertia_precognition_test_controller.rb`. Owns `precognition_spec.rb` (43).

## Acceptance criteria

- `precognition_spec.rb` passes.
