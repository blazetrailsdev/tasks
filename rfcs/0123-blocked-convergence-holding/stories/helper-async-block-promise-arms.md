---
title: "helper-async-block-promise-arms"
status: draft
updated: 2026-12-09
rfc: "0123-blocked-convergence-holding"
cluster: null
packages: []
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

`OutputBuffer#capture` (`packages/actionview/lib/buffers.ts`) now has Rails' one-arm shape
(`vendor/rails/v8.1.4.1/actionview/lib/action_view/buffers.rb:72-79`): a compiled TSE async
block captures into its own `OutputBuffer` and resolves to it (`emitSteps`' `blockBufval`,
`packages/tse-compiler/lib/emit-js.ts`). An async block still makes the block's caller see a
promise, so every helper that hands a block to `CaptureHelper#capture` keeps an arm that awaits it:

- `CaptureHelper#capture` / `#content_for` / `#provide` (`lib/helpers/capture-helper.ts`;
  `capture_helper.rb:47-63`)
- `TagHelper#content_tag` and `TagBuilder#content_tag_string` callers (`lib/helpers/tag-helper.ts`)
- `AssetTagHelper` (`lib/helpers/asset-tag-helper.ts:315`), `FormTagHelper` (`form-tag-helper.ts:242`),
  `JavaScriptHelper` (`javascript-helper.ts:42`), `FormHelper` (`form-helper.ts:910,996,1051`),
  `Tags::Label`, `Tags::Select`, `Tags::CollectionHelpers`
- `CacheHelper#cache` (its `yield` concatenates the block's own buffer) and `#write_fragment_for`
  (awaits the block's buffer after `output_buffer.capture`, `cache_helper.rb:292-295`)

Each carries `@inventedArm if` / `then — CONVERGEABLE helper-async-block-promise-arms`.

## Acceptance criteria

- Each helper above answers an async block in Rails' shape (one arm), e.g. by an operator-ruled
  async signature for block-taking helpers, and every receipt naming this story is deleted.
- `render cached outer partial with cached inner partial` (`log_subscriber_test.rb:216-235`)
  keeps passing.
