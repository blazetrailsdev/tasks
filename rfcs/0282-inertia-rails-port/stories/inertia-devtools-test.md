---
title: "Port devtools_spec.rb"
status: in-progress
updated: 2026-12-26
rfc: "0282-inertia-rails-port"
cluster: in-testing
packages: ["inertia"]
deps:
  [
    "inertia-devtools",
    "inertia-devtools-locators",
    "inertia-precognition",
    "inertia-test-helpers",
    "inertia-test-dummy-app",
  ]
deps-rfc: []
est-loc: 800
priority: null
pr: trails#11896
claim: "2026-12-26T18:40:19Z"
assignee: "inertia-controller"
blocked-by: null
closed-reason: null
---

## Context

`vendor/inertia_rails/v3.24.0/spec/inertia/devtools_spec.rb` (91 examples), which includes precognition requests (`:167-168`). Ports the `spec/dummy` controllers and routes these examples hit into `packages/inertia/test/dummy` (RFC §1).

## Acceptance criteria

- The 91 examples pass, or carry `PERMANENT-SKIP:` where a locator receipt applies.
