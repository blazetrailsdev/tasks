---
title: "Port helper, rails_mimic, encrypt_history and instrumentation specs"
status: draft
updated: 2026-12-08
rfc: "0000-inertia-rails-port"
cluster: in-testing
packages: ["inertia"]
deps: ["inertia-renderer", "inertia-ssr", "inertia-test-helpers", "inertia-test-dummy-app"]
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

`helper_spec.rb`, `rails_mimic_spec.rb`, `encrypt_history_spec.rb`, `instrumentation_spec.rb` (48 examples). `instrumentation_spec` asserts on `ssr.inertia_rails` events, so it needs `inertia-ssr`. `rails_mimic_spec` asserts through the test helpers. Ports the `spec/dummy` controllers and routes these examples hit into `packages/inertia/test/dummy` (RFC §1).

## Acceptance criteria

- All four files pass.
