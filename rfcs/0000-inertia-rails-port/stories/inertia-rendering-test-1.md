---
title: "Port rendering_spec.rb :1-377"
status: draft
updated: 2026-12-08
rfc: "0000-inertia-rails-port"
cluster: in-testing
packages: ["inertia"]
deps: ["inertia-renderer", "inertia-middleware", "inertia-test-dummy-app"]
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

`vendor/inertia_rails/v3.24.0/spec/inertia/rendering_spec.rb` lines 1-377 (41 examples, contexts `first load` through `with serializers nested in prop type results`). Ports the `spec/dummy` controllers and routes these examples hit into `packages/inertia/test/dummy` (RFC §1).

## Acceptance criteria

- The 41 examples pass.
