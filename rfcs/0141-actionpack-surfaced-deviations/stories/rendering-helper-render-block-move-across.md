---
title: "rendering-helper-render-block-move-across"
status: draft
updated: 2026-12-06
rfc: "0141-actionpack-surfaced-deviations"
cluster: null
packages: ["actionview"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`ActionView::Helpers::RenderingHelper#render(options = {}, locals = {}, &block)`
(`vendor/rails/v8.0.5.2/actionview/lib/action_view/helpers/rendering_helper.rb:138`)
is called by `ActionText::ContentHelper#render_action_text_attachments` as
`render(layout: attachment_gallery, object: attachment_gallery) do ... end`
(`vendor/rails/v8.0.5.2/actiontext/app/helpers/action_text/content_helper.rb:44-50`).
trails' `Base#render(options, locals, block)` (`packages/actionview/lib/base.ts:330`)
takes the block third, so `packages/actiontext/lib/app/helpers/action-text/content-helper.ts:80`
passes `undefined` for `locals`. A scoped `lint-call-args.ts --package actiontext`
run (trails#11185) reports it as
`render(kwargs{layout=ref:attachmentGallery,object=ref:attachmentGallery})`.

## Acceptance criteria

- `render` moves a function passed in `locals`' slot across to `block` at the top of its body
  (CLAUDE.md, "An optional positional before trailing options or a block": a callable and a
  plain object are told apart by type).
- `content-helper.ts` calls `this.render({ layout, object }, async () => ...)` as Rails does.
- `lint-call-args.ts --package actiontext` reports no row for that call.
