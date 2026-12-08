---
title: "Port rendering_test.rb lines 962-1417"
status: draft
updated: 2026-12-08
rfc: "0281-view-component-gem-port"
cluster: vc-testing
packages: ["view-component"]
deps:
  [
    "view-component-compiler",
    "view-component-test-helpers",
    "view-component-slots",
    "view-component-slot-types",
    "view-component-collection",
    "view-component-inline-template",
  ]
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/view_component/v4.25.0/test/sandbox/test/rendering_test.rb` (1,417 lines, 142 tests) is split at test boundaries
into three stories. This one owns `:962-1417`. Port in file order against the sandbox fixture components in
`vendor/view_component/v4.25.0/test/sandbox/app/components/` (as `.ts` + kebab-case `.html.tse`
sidecars). A test that builds a component with `Class.new` or depends on run-time
eval is parked `it.skip` under `PERMANENT-SKIP:` per RFC §5.

## Acceptance criteria

- Every test starting in `rendering_test.rb:962-1417` is ported or parked with a citation.
