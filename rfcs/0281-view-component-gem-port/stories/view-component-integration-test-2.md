---
title: "Port integration_test.rb lines 402-799"
status: draft
updated: 2026-12-08
rfc: "0281-view-component-gem-port"
cluster: vc-testing
packages: ["view-component", "actionpack"]
deps:
  [
    "view-component-engine",
    "view-component-test-helpers",
    "view-component-slots",
    "view-component-slot-types",
    "view-component-collection",
    "view-component-previews",
  ]
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/view_component/v4.25.0/test/sandbox/test/integration_test.rb` (799 lines, 79 tests) drives the sandbox app
through controller requests, preview requests included. It is split at a test
boundary, and this story owns `:402-799`. Port in file order against the sandbox fixture components in
`vendor/view_component/v4.25.0/test/sandbox/app/components/` (as `.ts` + kebab-case `.html.tse`
sidecars). A test that builds a component with `Class.new` or depends on run-time
eval is parked `it.skip` under `PERMANENT-SKIP:` per RFC §5.

## Acceptance criteria

- Every test starting in `integration_test.rb:402-799` is ported or parked with a citation.
