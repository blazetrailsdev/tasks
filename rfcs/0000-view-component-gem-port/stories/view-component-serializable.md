---
title: "Port ViewComponent::Serializable and the ActiveJob serializer (render_later)"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-features
packages: ["view-component", "activejob"]
deps:
  [
    "view-component-collection",
    "view-component-slots",
    "view-component-slot-types",
    "view-component-engine",
    "view-component-test-helpers",
  ]
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

This story ports:

- `vendor/view_component/v4.25.0/lib/view_component/serializable.rb:1-27` (`render_later`, `:19-25`);
- `serializable/proxy.rb:1-110`, which records slot calls for replay;
- `active_job_serializer.rb:1-23`;
- the engine's `serializable` initializer (`engine.rb:86-91`).

The test file is `vendor/view_component/v4.25.0/test/sandbox/test/serializable_test.rb` (221 lines, 26 tests).

## Acceptance criteria

- `UserCardComponent.renderLater({ user }).withItem(...)` round-trips through
  an ActiveJob argument and renders the same output.
- `serializable_test.rb` is ported.
