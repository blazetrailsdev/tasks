---
title: "Port the prop-type and prop-mixin spec files"
status: draft
updated: 2026-12-08
rfc: "0000-inertia-rails-port"
cluster: in-testing
packages: ["inertia"]
deps: ["inertia-prop-types", "inertia-test-helpers"]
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

RFC Design §7 spec table: `{always,base,lazy,defer,merge,once,cached}_prop_spec.rb`, `prop_{mergeable,onceable,cacheable,transformer}_spec.rb` (99 examples).

## Acceptance criteria

- All listed files pass or carry `PERMANENT-SKIP:` per §8.
