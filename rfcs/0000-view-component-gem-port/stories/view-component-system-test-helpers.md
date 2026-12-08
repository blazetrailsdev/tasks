---
title: "Port ViewComponent::SystemTestHelpers and its system-test controller on Vitest and Playwright"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-testing
packages: ["view-component", "actionpack"]
deps: [view-component-test-helpers, view-component-engine]
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/view_component/v4.25.0/lib/view_component/system_test_helpers.rb:1-27`
(`with_rendered_component_path`, `:12-26`), `system_test_case.rb:1-13`,
and `app/controllers/view_components_system_test_controller.rb:1-37`
(serves a rendered component from a temp dir, with the path-traversal guard
at `:28-35`). System tests run on Vitest + Playwright (CLAUDE.md, "System
testing runs on Vitest"). `system_spec_helpers.rb` (RSpec) is out (RFC §5).

Tests: `view_component_system_test.rb` (5),
`system_test_entrypoint_path_traversal_poc_test.rb` (1).

## Acceptance criteria

- A Vitest system test renders a component and drives it in a browser.
- The path-traversal test passes.
