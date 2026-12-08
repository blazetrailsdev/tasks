---
title: "Port devtools_spec.rb"
status: draft
updated: 2026-12-08
rfc: "0000-inertia-rails-port"
cluster: in-testing
packages: ["inertia"]
deps: ["inertia-devtools", "inertia-devtools-locators", "inertia-test-helpers"]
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

`spec/inertia/devtools_spec.rb` (91 examples). The `devtools/*_spec.rb` files are owned by `inertia-devtools` and `inertia-devtools-locators`.

## Acceptance criteria

- The 91 examples pass or carry `PERMANENT-SKIP:`.
