---
title: "Port ViewComponent::Preview and the previews controller and views"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-tooling
packages: ["view-component", "actionpack"]
deps: [view-component-engine, view-component-test-helpers]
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

`vendor/view_component/v4.25.0/lib/view_component/preview.rb:1-111` (`render`,
`render_with_template`, `all`, `find`, `examples`, `layout`,
`preview_example_template_path`), `app/controllers/concerns/view_component/preview_actions.rb:1-105`,
`app/controllers/view_components_controller.rb:1-7` and
`app/views/view_components/*.html.erb` (ported as `.tse`). Preview
classes live in `test/components/previews` (`config.rb:232-255`); their
`examples` are `public_instance_methods(false)`, which
`defineModule`'s section record answers (CLAUDE.md, "Method visibility is
compile-time only"). `TestHelpers#render_preview` (`test_helpers.rb:87-118`)
lands here.

Tests: `integration_test.rb` preview cases,
`default_preview_layout_integration_test.rb` (5),
`security_preview_template_poc_test.rb` (1).

## Acceptance criteria

- `/rails/view_components` lists previews and renders each example in a
  booted trails app.
- The preview tests ported.
