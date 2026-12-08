---
title: "Port ViewComponent::Base's instance render path, helpers and content"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-core
packages: ["view-component", "actionview"]
deps: [view-component-config-and-errors]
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

RFC Design §2–§4. `vendor/view_component/v4.25.0/lib/view_component/base.rb`:
`render_in` (`:125-147`), `render_parent` / `render_parent_to_string`
(`:149-185`), `before_render` / `around_render` / `render?`
(`:202-222`), `render` (`:229-261`), `capture`, `controller`,
`helpers` and its strict-helpers `method_missing` (`:263-315`),
`content` / `content?` (`:352-375`), `__vc_render_uncached`
(`:403-480`) and the reused-instance check (`:536-610`). Plus
`with_content_helper.rb` (13), `request_details.rb` (40),
`instrumentation.rb` (42), and the `ActionView::OutputBuffer#with_buffer`
reopen at `base.rb:20-31` (lands in actionview if not already there).

A component is constructed with `new` and its options object
(`render(new UserCardComponent({ user }))`); actionview's `render` must
dispatch to an object that answers `renderIn`, as Rails'
`ActionView::Helpers::RenderingHelper#render` does.

Until `view-component-compiler` lands, the tests here use components that
define `call()` directly (Design §2.5).

## Acceptance criteria

- `render(new X(...))` from a view and from a controller renders a
  `call()`-defined component, with `before_render`, `render?` and
  `content` behaving as in Rails.
- `base_test.rb` (26 tests) ported, components with sidecar templates
  parked behind `view-component-compiler` with a `CONVERGEABLE` receipt.
- The helpers `method_missing` gets its docs/method-missing-definers.md row.
