---
title: "Port ViewComponent::Base's instance render path, helpers and content"
status: draft
updated: 2026-12-08
rfc: "0281-view-component-gem-port"
cluster: vc-core
packages: ["view-component", "actionview"]
deps: ["view-component-config-and-errors"]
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

RFC Design §2–§4. `vendor/view_component/v4.25.0/lib/view_component/base.rb`: `render_in` (`:125-147`),
`render_parent` and `render_parent_to_string` (`:149-185`), `before_render`,
`around_render` and `render?` (`:202-222`), `render` (`:229-261`), `capture`,
`controller`, and `helpers` with its strict-helpers `method_missing`
(`:263-315`), `content` and `content?` (`:352-375`), `__vc_render_uncached`
(`:403-480`) and the reused-instance check (`:536-610`). Also
`with_content_helper.rb` (13 lines), `request_details.rb` (40) and
`instrumentation.rb` (42), plus the `ActionView::OutputBuffer#with_buffer`
reopen at `base.rb:20-31` (it lands in actionview if not already there).

A component is built with `new` and its options object
(`render(new UserCardComponent({ user }))`). actionview's `render` must
dispatch to any object that answers `renderIn`, as Rails'
`ActionView::Helpers::RenderingHelper#render` does. Until
`view-component-compiler` lands, only components that define `call()` render
(Design §2.5). Lib only: `base_test.rb` is `view-component-base-test`.

## Acceptance criteria

- `render(new X(...))` renders a `call()`-defined component from a view and
  from a controller, and `beforeRender`, `isRender` and `content` behave as in
  Rails.
- The helpers `method_missing` gets its docs/method-missing-definers.md row.
