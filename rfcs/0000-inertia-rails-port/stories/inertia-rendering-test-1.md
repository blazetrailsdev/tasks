---
title: "Port rendering_spec.rb :1-1095"
status: draft
updated: 2026-12-08
rfc: "0000-inertia-rails-port"
cluster: in-testing
packages: ["inertia"]
deps: ["inertia-controller", "inertia-middleware", "inertia-test-helpers"]
deps-rfc: []
est-loc: 800
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/inertia_rails/v3.24.0/spec/inertia/rendering_spec.rb` lines 1-1095 (62 examples, through `context 'deferred prop rendering'`), plus the dummy-app controller actions it hits.

## Acceptance criteria

- The 62 examples pass.
