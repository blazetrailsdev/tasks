---
title: "Port rendering_spec.rb :378-824"
status: in-progress
updated: 2026-12-26
rfc: "0282-inertia-rails-port"
cluster: in-testing
packages: ["inertia"]
deps: ["inertia-renderer", "inertia-middleware", "inertia-test-dummy-app"]
deps-rfc: []
est-loc: 700
priority: null
pr: trails#11896
claim: "2026-12-26T18:40:19Z"
assignee: "inertia-controller"
blocked-by: null
closed-reason: null
---

## Context

`vendor/inertia_rails/v3.24.0/spec/inertia/rendering_spec.rb` lines 378-824 (54 examples, contexts `partial rendering` through `merged prop rendering`). Ports the `spec/dummy` controllers and routes these examples hit into `packages/inertia/test/dummy` (RFC §1).

## Acceptance criteria

- The 54 examples pass.
