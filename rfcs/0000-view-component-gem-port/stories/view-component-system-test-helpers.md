---
title: "Port ViewComponent::SystemTestHelpers, its controller and route on Vitest and Playwright"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-testing
packages: ["view-component", "actionpack"]
deps: ["view-component-test-helpers", "view-component-engine"]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

This story ports:

- `vendor/view_component/v4.25.0/lib/view_component/system_test_helpers.rb:1-27` (`with_rendered_component_path`,
  `:12-26`) and `system_test_case.rb:1-13`;
- `vendor/view_component/v4.25.0/app/controllers/view_components_system_test_controller.rb:1-37`, with
  its path-traversal guard at `:28-35`;
- the test-env `_system_test_entrypoint` route, `engine.rb:140-144`.

System tests run on Vitest and Playwright (CLAUDE.md, "System testing runs on
Vitest"). `system_spec_helpers.rb` is RSpec and out of scope (RFC §5). Test
files: `vendor/view_component/v4.25.0/test/sandbox/test/view_component_system_test.rb` (5) and
`system_test_entrypoint_path_traversal_poc_test.rb` (1).

## Acceptance criteria

- A Vitest system test renders a component and drives it in a browser.
- Both test files are ported.
