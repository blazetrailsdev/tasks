---
title: "Port the sharing spec files"
status: in-progress
updated: 2026-12-26
rfc: "0282-inertia-rails-port"
cluster: in-testing
packages: ["inertia"]
deps: ["inertia-renderer", "inertia-test-helpers", "inertia-test-dummy-app"]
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

`sharing_spec.rb`, `conditional_sharing_spec.rb`, `error_sharing_spec.rb`, `flash_sharing_spec.rb` (51 examples). `flash_sharing_spec` asserts through the test helpers. Ports the `spec/dummy` controllers and routes these examples hit into `packages/inertia/test/dummy` (RFC §1).

## Acceptance criteria

- All four files pass.
