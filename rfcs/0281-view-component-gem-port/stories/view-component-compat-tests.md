---
title: "Port the small integration test files (compatibility, layouts, mailer, instrumentation, annotation, engine)"
status: draft
updated: 2026-12-08
rfc: "0281-view-component-gem-port"
cluster: vc-testing
packages: ["view-component", "actionmailer"]
deps: ["view-component-engine", "view-component-test-helpers"]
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

These files in `vendor/view_component/v4.25.0/test/sandbox/test/` have no other owner:

- `action_view_compatibility_test.rb` (5 tests)
- `layouts_test.rb` (5)
- `mailer_test.rb` (4, needs actionmailer)
- `instrumentation_test.rb` (5)
- `template_annotation_test.rb` (5)
- `initializers/engine_test.rb` (1)
- `rendering_allocations_test.rb` (2): asserts Ruby object-allocation counts,
  so it is parked `PERMANENT-SKIP:` citing CLAUDE.md, "Runtime facts Node does
  not expose" (allocated-object count)
- `better_html_test.rb` (1): needs the unported better_html gem, so it is
  parked `PERMANENT-SKIP:` per RFC §5

Port in file order against the sandbox fixture components in
`vendor/view_component/v4.25.0/test/sandbox/app/components/` (as `.ts` + kebab-case `.html.tse`
sidecars). A test that builds a component with `Class.new` or depends on run-time
eval is parked `it.skip` under `PERMANENT-SKIP:` per RFC §5.

## Acceptance criteria

- Every test in the eight files is ported or parked with a citation.
