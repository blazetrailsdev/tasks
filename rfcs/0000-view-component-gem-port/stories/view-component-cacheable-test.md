---
title: "Port view_component's cacheable test files"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-testing
packages: ["view-component"]
deps: [view-component-cache-digest, view-component-test-helpers]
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

`vendor/view_component/v4.25.0/test/sandbox/test/cacheable_test.rb` (1,606 lines, 135 tests),
`cacheable_integration_test.rb` (14), `cacheable_review_test.rb` (21).
Same rules as `view-component-rendering-test`: port in file order, park
runtime-eval cases `PERMANENT-SKIP:` per RFC §5, and if the files exceed
the LOC ceiling ship through a line range and file the remainder as a
follow-up story naming the range.

## Acceptance criteria

- Every test in the three files is ported, parked with a citation, or in a
  filed follow-up story.
