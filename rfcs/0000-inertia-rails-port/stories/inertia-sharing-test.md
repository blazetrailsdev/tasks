---
title: "Port the sharing spec files"
status: draft
updated: 2026-12-08
rfc: "0000-inertia-rails-port"
cluster: in-testing
packages: ["inertia"]
deps: ["inertia-renderer", "inertia-test-helpers", "inertia-test-dummy-app"]
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`sharing_spec.rb`, `conditional_sharing_spec.rb`, `error_sharing_spec.rb`, `flash_sharing_spec.rb` (51 examples). `flash_sharing_spec` asserts through the test helpers. Ports the `spec/dummy` controllers and routes these examples hit into `packages/inertia/test/dummy` (RFC §1).

## Acceptance criteria

- All four files pass.
