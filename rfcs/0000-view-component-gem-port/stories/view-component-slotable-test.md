---
title: "Port view_component's slotable_test.rb"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-testing
packages: ["view-component"]
deps: [view-component-slots, view-component-test-helpers]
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

`vendor/view_component/v4.25.0/test/sandbox/test/slotable_test.rb` (978 lines, 79 tests) over the
sandbox's slot components (`test/sandbox/app/components/slots_*`). Same
rules as `view-component-rendering-test`.

## Acceptance criteria

- Every test in `slotable_test.rb` is ported or parked with a citation.
