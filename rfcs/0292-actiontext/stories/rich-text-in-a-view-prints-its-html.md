---
title: "A rich text attribute in a view prints its HTML"
status: draft
updated: 2026-12-28
rfc: "0292-actiontext"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`<%= post.body %>` on a loaded rich text renders `#<ActionText::RichText:0x…>` (escaped) instead of the HTML, with no error. Seen while running `examples/homepage` for trails#11983, in the show page. The way that works is `<%= await post.body.toString() %>`, as `packages/actiontext/test/dummy/app/views/messages/show.html.tse:5` writes it.

`RichText#toString` returns `this.body.toString()` (`packages/actiontext/lib/rich-text.ts`), which is typed `unknown` and awaited by its callers (`packages/actiontext/lib/content.ts:185`), so the output buffer's synchronous conversion (`packages/actionview/lib/buffers.ts:47-58`) gets no string and falls back to the object's default form.

Rails: `vendor/rails/v8.1.4.1/actiontext/app/models/action_text/rich_text.rb:40` delegates `to_s` to `body`, and `OutputBuffer#<<` (`actionview/lib/action_view/buffers.rb:42-52`) calls `value.to_s`, so `<%= @message.content %>` prints the HTML.

## Acceptance criteria

- The converged shape: `<%= richText %>`, or `<%= await richText %>` if the language forces the await, prints the same HTML as `await richText.toString()`.
- An expression whose string form is a promise raises in the output buffer, as a promise itself already does (`rejectThenable`), and never prints the object's default form.
- A test renders a rich text attribute in a view, and fails before the fix.
