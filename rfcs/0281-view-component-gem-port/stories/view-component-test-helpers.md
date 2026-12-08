---
title: "Port ViewComponent::TestHelpers and TestCase onto Vitest"
status: draft
updated: 2026-12-08
rfc: "0281-view-component-gem-port"
cluster: vc-testing
packages: ["view-component", "actionpack"]
deps: ["view-component-base-rendering"]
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

`vendor/view_component/v4.25.0/lib/view_component/test_helpers.rb:1-342`: `render_inline` (`:40-51`), `rendered_content`,
the `page` and selector assertions (`:8-25`), `render_in_view_context`
(`:120-133`), `with_variant`, `with_controller_class`, `with_format` and
`with_request_url` (`:135-281`), and `vc_test_controller` / `vc_test_request`
(`:283-321`). `test_case.rb:1-9` is `TestCase < ActiveSupport::TestCase`
including them. Tests run on Vitest (CLAUDE.md, "System testing runs on
Vitest"). Selector assertions use actionpack's rails-dom-testing (HTML5 only).

This story depends only on `base-rendering`, so it works with `call()`
components and every later story can use it. `render_preview` (`:87-118`)
lands in `view-component-previews`. The test files are
`view-component-test-helpers-test`.

## Acceptance criteria

- `renderInline(new X(...))` on a `call()` component returns a parsed
  fragment that `expect` and the selector assertions can query.
- `withVariant`, `withFormat`, `withRequestUrl` and `withControllerClass`
  restore their state after the block.
