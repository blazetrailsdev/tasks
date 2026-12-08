---
title: "Port test_helper_test.rb and the components/ helper tests"
status: draft
updated: 2026-12-08
rfc: "0281-view-component-gem-port"
cluster: vc-testing
packages: ["view-component"]
deps: ["view-component-test-helpers", "view-component-compiler"]
deps-rfc: []
est-loc: 550
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/view_component/v4.25.0/test/sandbox/test/test_helper_test.rb` (247 lines, 19 tests), plus
`components/described_class_test.rb`, `my_component_test.rb`,
`nil_described_class_test.rb` and `request_url_component_test.rb` (5 tests).
Port in file order against the sandbox fixture components in
`vendor/view_component/v4.25.0/test/sandbox/app/components/` (as `.ts` + kebab-case `.html.tse`
sidecars). A test that builds a component with `Class.new` or depends on run-time
eval is parked `it.skip` under `PERMANENT-SKIP:` per RFC §5.

## Acceptance criteria

- Every test in these five files is ported or parked with a citation.
