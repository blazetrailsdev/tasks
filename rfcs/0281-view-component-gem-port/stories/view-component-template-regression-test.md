---
title: "Port template_regression_test.rb"
status: draft
updated: 2026-12-08
rfc: "0281-view-component-gem-port"
cluster: vc-testing
packages: ["view-component"]
deps: ["view-component-compiler", "view-component-test-helpers"]
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/view_component/v4.25.0/test/sandbox/test/template_regression_test.rb` (414 lines, 13 tests) covers compiler
edge cases: variant naming, format fallback, and superclass compile order.
Port in file order against the sandbox fixture components in
`vendor/view_component/v4.25.0/test/sandbox/app/components/` (as `.ts` + kebab-case `.html.tse`
sidecars). A test that builds a component with `Class.new` or depends on run-time
eval is parked `it.skip` under `PERMANENT-SKIP:` per RFC §5.

## Acceptance criteria

- Every test is ported or parked with a citation.
