---
title: "Port base_test.rb and reused_instance_test.rb"
status: draft
updated: 2026-12-08
rfc: "0281-view-component-gem-port"
cluster: vc-testing
packages: ["view-component"]
deps: ["view-component-compiler", "view-component-test-helpers"]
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

`vendor/view_component/v4.25.0/test/sandbox/test/base_test.rb` (486 lines, 26 tests) and `reused_instance_test.rb` (195
lines, 11 tests) cover `Base`'s render path and `__vc_check_reused_instance!`.
They run after `compiler`, so none of their sidecar cases is parked.
Port in file order against the sandbox fixture components in
`vendor/view_component/v4.25.0/test/sandbox/app/components/` (as `.ts` + kebab-case `.html.tse`
sidecars). A test that builds a component with `Class.new` or depends on run-time
eval is parked `it.skip` under `PERMANENT-SKIP:` per RFC §5.

## Acceptance criteria

- Every test in both files is ported or parked with a citation.
