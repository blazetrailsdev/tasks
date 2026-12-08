---
title: "Port the sharing spec files"
status: draft
updated: 2026-12-08
rfc: "0000-inertia-rails-port"
cluster: in-testing
packages: ["inertia"]
deps: ["inertia-controller", "inertia-test-helpers"]
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`sharing_spec.rb`, `conditional_sharing_spec.rb`, `error_sharing_spec.rb`, `flash_sharing_spec.rb` (41 examples).

## Acceptance criteria

- All four files pass.
