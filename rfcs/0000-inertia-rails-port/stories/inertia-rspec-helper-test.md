---
title: "Port rspec_helper_spec.rb onto the vitest matchers"
status: draft
updated: 2026-12-08
rfc: "0000-inertia-rails-port"
cluster: in-testing
packages: ["inertia", "vitest-matchers"]
deps: ["inertia-test-helpers", "inertia-controller"]
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`spec/inertia/rspec_helper_spec.rb` (88 examples), asserting through the vitest matchers from `inertia-test-helpers`, including `rspec/deprecated.rb`'s deprecated matchers.

## Acceptance criteria

- The 88 examples pass.
