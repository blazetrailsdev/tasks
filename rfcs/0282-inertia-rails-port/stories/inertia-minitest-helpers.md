---
title: "Port inertia minitest.rb and test/integration/inertia_test.rb"
status: draft
updated: 2026-12-08
rfc: "0282-inertia-rails-port"
cluster: in-testing
packages: ["inertia", "actionpack"]
deps: ["inertia-test-helpers", "inertia-test-dummy-app"]
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC Design §4. `vendor/inertia_rails/v3.24.0/lib/inertia_rails/minitest.rb` → `packages/inertia/lib/minitest.ts`, the integration-test-case assertions. Owns `vendor/inertia_rails/v3.24.0/test/integration/inertia_test.rb` (64 tests). Ports the `spec/dummy` controllers and routes these examples hit into `packages/inertia/test/dummy` (RFC §1).

## Acceptance criteria

- `inertia_test.rb` (64) passes.
