---
title: "helper-async-block-promise-arms"
status: draft
updated: 2026-12-09
rfc: "0123-blocked-convergence-holding"
cluster: null
packages:
  - "actionview"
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

`OutputBuffer#capture` (`packages/actionview/lib/buffers.ts`) is async, with Rails' one-arm
begin/yield/ensure body (`vendor/rails/v8.1.4.1/actionview/lib/action_view/buffers.rb:72-79`)
run inside `IsolatedExecutionState.fork` keyed on the buffer (trails#11311). So
`CaptureHelper#capture`, `#content_for` and `#provide`, along with `field_set_tag`,
`javascript_tag`, `picture_tag`, `FormBuilder#button` and nested `fields_for`, are async and
have no invented arm.

These helpers are still synchronous when called without a block, with blockless call sites
throughout the repo, so their block arm still hands back `capture`'s promise through a `.then`:

- `TagHelper#content_tag` (`packages/actionview/lib/helpers/tag-helper.ts`, overloads typed
  `SafeBuffer | Promise<SafeBuffer>` when given a block; `tag_helper.rb:268-280`)
- `TagBuilder#tag_string` (`tag-helper.ts`; `tag_helper.rb:236-245`)
- `Tags::Label#render` (`lib/helpers/tags/label.ts`; `tags/label.rb`)
- `Tags::Select` (`lib/helpers/tags/select.ts`; `tags/select.rb:7-23`)
- `Tags::CollectionHelpers#render_collection` / `#render_collection_for`
  (`lib/helpers/tags/collection-helpers.ts`; `tags/collection_helpers.rb:85-110`), which now
  renders items one at a time, as Rails' `map` does

Callers that pass a block on to them (`link_to`, `mail_to`, `phone_to`, `sms_to`, `button_tag`)
have a return type that includes a promise. Each arm carries
`@inventedArm if` / `then — CONVERGEABLE helper-async-block-promise-arms`.

## Acceptance criteria

- Each helper above answers a block in Rails' one-arm shape. One way is an operator-ruled split
  between a sync blockless call and an async block call. Every receipt naming this story is deleted.
- `render cached outer partial with cached inner partial` (`log_subscriber_test.rb:216-235`)
  keeps passing.
