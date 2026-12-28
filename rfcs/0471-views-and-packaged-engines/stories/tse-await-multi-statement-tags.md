---
title: "Await every helper call in a multi-statement <% %> tag"
status: in-progress
updated: 2026-12-28
rfc: "0471-views-and-packaged-engines"
cluster: null
packages:
  - "tse-compiler"
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11999
claim: "2026-12-28T22:26:27Z"
assignee: "tse-await-multi-statement-tags"
blocked-by: null
closed-reason: null
---

## Context

`OutputBuffer#capture` is async (trails#11311), so `content_for` / `provide` / `cache` and friends
return promises. In an async render, `awaitedBlockCall` (`packages/tse-compiler/lib/emit-js.ts`)
awaits a `<% %>` tag's single-call statements when they are split by `;`. It also awaits a capture
helper that opens a block, and makes that block async. Rails' ERB runs these calls in order, and
erubi does not rewrite them (`vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/capture_helper.rb`
`content_for`/`provide`; `vendor/rails/v8.1.4.1/actionview/lib/action_view/buffers.rb:72-79`).

Two shapes still compile with no `await` (trails#11311 review #7, finding 23):

- Newline-separated calls without `;`: `<%\n provide("a", 1)\n provide("b", 2)\n %>`
- A call ahead of a block opener: `<% provide("a", 1); contentFor("s", () => { %>x<% }) %>`.
  Neither call is awaited, and the block stays synchronous, so the `contentFor` content is lost to a
  following `_layoutFor("s")` / `isContentFor("s")`.

## Acceptance criteria

- `awaitedBlockCall` splits a tag into top-level statements by ASI line breaks as well as `;`, and
  awaits each single-call statement.
- When the last statement opens a capture-helper block, the earlier statements are awaited and the
  block call is awaited with an async block.
- `packages/tse-compiler/test/emit-js.trails.test.ts` covers both shapes, and checks render order
  with `run`.
- Every promise the template creates has an owner (CLAUDE.md "Every promise has an owner").
