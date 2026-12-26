---
title: "Port inertia minitest.rb and test/integration/inertia_test.rb"
status: in-progress
updated: 2026-12-26
rfc: "0282-inertia-rails-port"
cluster: in-testing
packages: ["inertia", "actionpack"]
deps: ["inertia-test-helpers", "inertia-test-dummy-app"]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11896
claim: "2026-12-26T18:40:19Z"
assignee: "inertia-controller"
blocked-by: null
closed-reason: null
---

## Context

RFC Design §4. `vendor/inertia_rails/v3.24.0/lib/inertia_rails/minitest.rb` → `packages/inertia/lib/minitest.ts`, the integration-test-case assertions. Owns `vendor/inertia_rails/v3.24.0/test/integration/inertia_test.rb` (64 tests). Ports the `spec/dummy` controllers and routes these examples hit into `packages/inertia/test/dummy` (RFC §1).

## Acceptance criteria

- `inertia_test.rb` (64) passes.
