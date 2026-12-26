---
title: "Port rspec_helper_spec.rb onto the Vitest matchers"
status: in-progress
updated: 2026-12-26
rfc: "0282-inertia-rails-port"
cluster: in-testing
packages: ["inertia"]
deps: ["inertia-test-helpers", "inertia-test-dummy-app"]
deps-rfc: []
est-loc: 750
priority: null
pr: trails#11896
claim: "2026-12-26T18:40:19Z"
assignee: "inertia-controller"
blocked-by: null
closed-reason: null
---

## Context

`vendor/inertia_rails/v3.24.0/spec/inertia/rspec_helper_spec.rb` (88 examples), asserting through `@blazetrails/inertia/testing/vitest`, including `rspec/deprecated.rb`'s matchers. Ports the `spec/dummy` controllers and routes these examples hit into `packages/inertia/test/dummy` (RFC §1).

## Acceptance criteria

- The 88 examples pass.
