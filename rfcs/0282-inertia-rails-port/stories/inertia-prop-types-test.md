---
title: "Port the prop-type and prop-mixin spec files"
status: in-progress
updated: 2026-12-26
rfc: "0282-inertia-rails-port"
cluster: in-testing
packages: ["inertia"]
deps: ["inertia-prop-types", "inertia-test-helpers"]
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

RFC §7: `{always,base,lazy,defer,merge,once,cached}_prop_spec.rb`, `prop_{mergeable,onceable,cacheable,transformer}_spec.rb` (126 examples before shared-example expansion). `prop_transformer_spec` asserts through the test helpers.

## Acceptance criteria

- All listed files pass.
