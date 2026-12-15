---
title: "Writebook's translation button and first-page link render #<Promise>, and both apps' ViewHost types hide it"
status: in-progress
updated: 2026-12-15
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: 1
pr: trails#11458
claim: "2026-12-15T12:23:10Z"
assignee: "writebook-helpers-render-promises-for-block-tags"
blocked-by: null
closed-reason: null
---

## Context

In `examples/electron-writebook`, two helpers print `#<Promise:…>` into the page in place of markup. A tag called with a block always returns a Promise in trails (`packages/actionview/lib/helpers/tag-helper.ts`, `tagString`, whose block arm is `capture(…).then(…)`), and `safeJoin` turns an unawaited one into text.

- `app/helpers/translations-helper.ts` `translationButton` joins `tag().button(…, block)` and `tag().dialog(…, block)` without awaiting them. Checked on 2026-12-13 by calling the helper on a view: the outer `div` holds `#<Promise:…>#<Promise:…>` and nothing else. Every page with a translation button is affected.
- `app/helpers/books-helper.ts` `linkToFirstLeafable` joins `tag().span({ class: "btn" }, block)` the same way. Found by reading; not rendered.

Writebook does `tag.button … do … end + tag.dialog … do … end` (vendor/writebook/v1.2.9/app/helpers/translations_helper.rb:25) and `tag.span(class: "btn") do … end + tag.span(…)` (vendor/writebook/v1.2.9/app/helpers/books_helper.rb:25-33).

The type checker misses it because each app's hand-written `lib/trails-ext/view-host.ts` types `tag()` members and `linkTo` as returning `SafeBuffer`, where actionview declares `SafeBuffer | Promise<SafeBuffer>`. The chat app had the same two bugs, fixed in trails#11410, and its `ViewHost` (and the `Context` in `examples/chat/app/helpers/messages/attachment-presentation.ts`) still has the wrong type.

## Acceptance criteria

- `translationButton` and `linkToFirstLeafable` are async, await each block tag before joining, and render the markup Writebook renders.
- A test like `examples/chat/test/helpers/block-helpers.trails.test.ts` holds both, and fails on the current code.
- Both apps' `ViewHost` types, and chat's `AttachmentPresentation` `Context`, give a call with a block the Promise type actionview declares, so an unawaited one inside `safeJoin` or `.plus` is a type error.
