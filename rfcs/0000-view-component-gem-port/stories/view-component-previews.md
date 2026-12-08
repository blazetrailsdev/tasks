---
title: "Port ViewComponent::Preview, the previews controller, views and routes"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-tooling
packages: ["view-component", "actionpack"]
deps: ["view-component-engine", "view-component-test-helpers"]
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

This story ports:

- `vendor/view_component/v4.25.0/lib/view_component/preview.rb:1-111`;
- `vendor/view_component/v4.25.0/app/controllers/concerns/view_component/preview_actions.rb:1-105`;
- `app/controllers/view_components_controller.rb:1-7`;
- `app/views/view_components/*.html.erb`, ported as `.tse`;
- the preview routes in the engine's `after_initialize` (`engine.rb:120-137`);
- `TestHelpers#render_preview` (`test_helpers.rb:87-118`).

`examples` is `public_instance_methods(false)`, which `defineModule`'s section
record answers (CLAUDE.md, "Method visibility is compile-time only"). Test
files:

- `vendor/view_component/v4.25.0/test/sandbox/test/components/render_preview_test.rb` (14)
- `components/without_preview_component_test.rb` (1)
- `default_preview_layout_integration_test.rb` (5)
- `security_preview_template_poc_test.rb` (1)

## Acceptance criteria

- `/rails/view_components` lists the previews and renders each example in a
  booted trails app.
- The four test files are ported.
