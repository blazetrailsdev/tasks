---
title: "Chat's room page in a playground tab is missing lexxy's form helper"
status: closed
updated: 2026-12-20
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Delivered by trails#11556 (0db12fad81): the tab now seats actiontext's app/helpers in its VFS so ActionText::TagHelper is included and lexxy's prepend reaches views (PR body names this story's cause as fixed). origin/main smoke.mjs chat section types into 'lexxy-editor [contenteditable=true]' and asserts 'Hello from the Lexxy composer' posts, which fails if rooms#show can't render the composer — that is the regression guard."
---

## Context

In a playground tab, chat's `rooms#show` raises `ActionView::Template::Error (this._templateObject.lexxyRichTextareaTag is not a function)`. Under Node, chat's `test/controllers/rooms-controller.test.ts` passes, and `ApplicationController.helpers().lexxyRichTextareaTag` is a function.

What was measured in the tab, on both the Vite dev server and the built playground (trails#11556):

- `Lexxy.isSupportsEditorAdapter()` is false, so `packages/lexxy/lib/lexxy/engine.ts`'s `lexxy.initialize` initializer registers a `to_prepare` block that prepends lexxy's `TagHelper` onto `ActionText.TagHelper`, and `FormHelper` / `FormBuilder` onto ActionView's.
- That block runs, and afterward `ActionText.TagHelper.prototype.lexxyRichTextareaTag` is a function.
- `TopLevel.ApplicationController.helpers()` has `formWith` but not `lexxyRichTextareaTag`.

Rails prepends in `lexxy/lib/lexxy/engine.rb`'s `lexxy.initialize` `to_prepare` block, and a later `include`'s method lookup sees the prepended module. `packages/actiontext/lib/engine.ts`'s `action_text.helper` hands `Engine#helpers` (`packages/trailties/lib/engine.ts:279`, which `include`s each helper into a plain object) to `helper` on `action_controller_base`. In the tab, the controller's helper module does not pick up the prepend. Whether that is a second module instance in the tab, or `rbClearMethodCache` not reaching the copy, is not yet known.

## Acceptance criteria

- In a playground tab (`#app=chat`), after first-run setup, `rooms#show` renders the composer, on the dev server and on a `vite build --base /playground/` build.
- The cause is named, and fixed where it lives, with a regression test that fails before the fix.
- `packages/website/playground/scripts/smoke.mjs`'s chat section passes in CI.
