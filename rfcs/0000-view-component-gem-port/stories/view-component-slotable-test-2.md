---
title: "Port slotable_test.rb lines 495-978"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-testing
packages: ["view-component"]
deps: ["view-component-slots", "view-component-slot-types", "view-component-test-helpers"]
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

`vendor/view_component/v4.25.0/test/sandbox/test/slotable_test.rb` (978 lines, 79 tests) is split at a test boundary.
This story owns `:495-978`. Port in file order against the sandbox fixture components in
`vendor/view_component/v4.25.0/test/sandbox/app/components/` (as `.ts` + kebab-case `.html.tse`
sidecars). A test that builds a component with `Class.new` or depends on run-time
eval is parked `it.skip` under `PERMANENT-SKIP:` per RFC §5.

## Acceptance criteria

- Every test starting in `slotable_test.rb:495-978` is ported or parked with a citation.
