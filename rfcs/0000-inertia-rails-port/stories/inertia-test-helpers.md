---
title: "Port inertia testing helpers to vitest matchers and test-case assertions"
status: draft
updated: 2026-12-08
rfc: "0000-inertia-rails-port"
cluster: in-core
packages: ["inertia", "vitest-matchers"]
deps: ["inertia-renderer"]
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

RFC Design §4. `vendor/inertia_rails/v3.24.0/lib/inertia_rails/testing.rb`, `rspec.rb`, `rspec/deprecated.rb`, `minitest.rb`. RSpec matchers become `@blazetrails/vitest-matchers` matchers (`toRenderComponent`, `toHaveExactProps`, `toIncludeProps`, …). Minitest assertions become trails test-case assertions. Owns `test/integration/inertia_test.rb` (64 tests).

## Acceptance criteria

- `inertia_test.rb` (64) passes.
- Every `*-test` story can assert through `inertia` and the matchers.
