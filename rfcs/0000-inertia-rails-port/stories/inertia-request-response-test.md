---
title: "Port request/response and misc spec files"
status: draft
updated: 2026-12-08
rfc: "0000-inertia-rails-port"
cluster: in-testing
packages: ["inertia"]
deps: ["inertia-controller", "inertia-middleware", "inertia-test-helpers"]
deps-rfc: []
est-loc: 800
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`request_spec.rb`, `response_spec.rb`, `conditional_get_variant_spec.rb`, `rails_mimic_spec.rb`, `renderer_spec.rb`, `static_controller_spec.rb`, `helper_spec.rb`, `encrypt_history_spec.rb`, `instrumentation_spec.rb` (93 examples).

## Acceptance criteria

- All nine files pass.
