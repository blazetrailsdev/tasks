---
title: "Port cacheable_integration_test.rb and cacheable_review_test.rb"
status: draft
updated: 2026-12-08
rfc: "0281-view-component-gem-port"
cluster: vc-testing
packages: ["view-component"]
deps: ["view-component-cache-digest", "view-component-test-helpers"]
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

`vendor/view_component/v4.25.0/test/sandbox/test/cacheable_integration_test.rb` (229 lines, 14 tests) and
`cacheable_review_test.rb` (264 lines, 21 tests). Port in file order against the sandbox fixture components in
`vendor/view_component/v4.25.0/test/sandbox/app/components/` (as `.ts` + kebab-case `.html.tse`
sidecars). A test that builds a component with `Class.new` or depends on run-time
eval is parked `it.skip` under `PERMANENT-SKIP:` per RFC §5.

## Acceptance criteria

- Every test in both files is ported or parked with a citation.
