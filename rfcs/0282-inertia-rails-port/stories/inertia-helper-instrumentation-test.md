---
title: "Port helper, rails_mimic, encrypt_history and instrumentation specs"
status: in-progress
updated: 2026-12-26
rfc: "0282-inertia-rails-port"
cluster: in-testing
packages: ["inertia"]
deps: ["inertia-renderer", "inertia-ssr", "inertia-test-helpers", "inertia-test-dummy-app"]
deps-rfc: []
est-loc: 550
priority: null
pr: trails#11896
claim: "2026-12-26T18:40:19Z"
assignee: "inertia-controller"
blocked-by: null
closed-reason: null
---

## Context

`helper_spec.rb`, `rails_mimic_spec.rb`, `encrypt_history_spec.rb`, `instrumentation_spec.rb` (48 examples). `instrumentation_spec` asserts on `ssr.inertia_rails` events, so it needs `inertia-ssr`. `rails_mimic_spec` asserts through the test helpers. Ports the `spec/dummy` controllers and routes these examples hit into `packages/inertia/test/dummy` (RFC §1).

## Acceptance criteria

- All four files pass.
