---
title: "ApplicationController.render has no route helpers when the renderer runs first"
status: in-progress
updated: 2026-12-13
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11390
claim: "2026-12-13T02:30:06Z"
assignee: "campfire-mentionees-test-user-path-missing-from-render"
blocked-by: null
closed-reason: null
---

## Context

`examples/chat/test/models/message.test.ts` "mentionees" fails on `main` when the file runs alone or in the full suite: `ActionView::Template::Error: this.userPath is not a function`, from `examples/chat/app/helpers/users/avatars-helper.ts:24`, reached by `mentionAttachmentFor` (`examples/chat/test/test-helper.ts:351`), which calls `ApplicationController.render({ partial: "users/mention" })`. Reproduced on 1016c30a6e with no local changes. The route helpers are not on the view when the renderer is the first thing to use the controller.

Upstream: `vendor/campfire/v1.5.13/test/models/message_test.rb`.

## Acceptance criteria

- "mentionees" passes when `test/models/message.test.ts` is run alone.
- The fix is where the route helpers should reach the view, not a route load in the test.
