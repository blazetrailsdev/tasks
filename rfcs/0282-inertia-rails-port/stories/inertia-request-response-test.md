---
title: "Port request/response spec files"
status: in-progress
updated: 2026-12-26
rfc: "0282-inertia-rails-port"
cluster: in-testing
packages: ["inertia"]
deps: ["inertia-renderer", "inertia-middleware", "inertia-test-dummy-app"]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11896
claim: "2026-12-26T18:40:19Z"
assignee: "inertia-controller"
blocked-by: null
closed-reason: null
---

## Context

`request_spec.rb`, `response_spec.rb`, `conditional_get_variant_spec.rb`, `renderer_spec.rb`, `static_controller_spec.rb` (63 examples). Ports the `spec/dummy` controllers and routes these examples hit into `packages/inertia/test/dummy` (RFC §1).

## Acceptance criteria

- All five files pass.
