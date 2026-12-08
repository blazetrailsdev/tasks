---
title: "Port ViewComponent::InlineTemplate as a static template field emitted by build-views"
status: draft
updated: 2026-12-08
rfc: "0281-view-component-gem-port"
cluster: vc-features
packages: ["view-component", "trails-tsc"]
deps:
  ["view-component-compiler", "view-component-build-views-sidecars", "view-component-test-helpers"]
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

`vendor/view_component/v4.25.0/lib/view_component/inline_template.rb:1-55` has a class-level `method_missing` that answers
any `*_template` call (`:10-39`). RFC Design §4 replaces it with a static
`tseTemplate` field per registered handler. This story owns both halves:

- the runtime: `Template::Inline`, `template.rb:76-108`;
- the build-views emission: read the field's plain template literal from the
  component's TS AST, emit it as a module, and fail the build on an
  interpolated literal or on two inline templates
  (`MultipleInlineTemplatesError`).

The test file is `vendor/view_component/v4.25.0/test/sandbox/test/inline_template_test.rb` (315 lines, 19 tests).

## Acceptance criteria

- A component whose static `tseTemplate` field holds a plain template literal
  renders after `trails build`.
- A template literal with an interpolation fails the build and names the file.
- `inline_template_test.rb` is ported, with the anonymous-class cases parked
  `PERMANENT-SKIP:` per RFC §5.
