---
title: "Port view_component's rendering_test.rb"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-testing
packages: ["view-component"]
deps:
  [
    view-component-test-helpers,
    view-component-slots,
    view-component-collection,
    view-component-inline-template,
  ]
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/view_component/v4.25.0/test/sandbox/test/rendering_test.rb` (1,417 lines, 142 tests) is the
gem's main behavioural suite, over the sandbox components in
`test/sandbox/app/components/`. Port the fixture components it needs
(as `.ts` + `.tse` sidecars) and the tests in file order. Tests that
build components with `Class.new` or rely on runtime eval park as
`PERMANENT-SKIP:` per RFC §5. If the file exceeds the LOC ceiling, ship
through a line range and file the remainder as a follow-up story naming the
range.

## Acceptance criteria

- Every test in `rendering_test.rb` is ported, parked with a citation, or
  in a filed follow-up story.
