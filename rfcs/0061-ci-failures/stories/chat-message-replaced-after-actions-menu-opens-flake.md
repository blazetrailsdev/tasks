---
title: "chat-message-replaced-after-actions-menu-opens-flake"
status: done
updated: 2026-12-17
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11531
claim: "2026-12-17T17:58:36Z"
assignee: "activestorage-image-magick-svg-analyzer-test-times-out-at-5s"
blocked-by: null
closed-reason: null
---

## Context

CI flake: `ComposerTest > editing a message with a mention keeps the mention` in the `Chat System Tests` job. Failed in attempt 2 of run 49966394207 (job 154310569830) at `e08953d8d6`. The same job passed on the same commit in run 49966394100. The PR (trails#11517) changes only citation text under `examples/chat`.

Failure: `TimeoutError: locator.click: Timeout 30000ms exceeded` at `examples/chat/test/system/composer.test.ts:73`, the `.message__edit-btn` click in `editAndSave`. Playwright's call log, in order:

- the edit button of `#message_933434482` resolved and the click was attempted
- "element was detached from the DOM, retrying"
- the button resolved again, then "element is not visible" on every retry until the timeout

`revealMessageActions` (`examples/chat/test/application-system-test-case.ts:130-146`) had already returned, so `.message__boost-btn` was visible and the options menu was open. The log shows the edit button was then replaced by one that is not visible. The likely reading, not confirmed, is that the message was re-rendered with its menu closed (`.message__actions-menu` is `display: none` by default, `examples/chat/app/javascript/stylesheets/messages.css:406`).

What replaced the element is not established. Untested candidates:

- the broadcast copy and the sender's `create.turbo_stream` response both render the message, and the second arrives after the menu opens
- `#positionLastMessage` in `examples/chat/app/javascript/controllers/messages_controller.js` moves it

Related: `chat-reveal-message-actions-menu-not-open-under-slow-frames` (done, trails#11392) covered the same test under artificial delays, where `revealMessageActions` itself timed out. This failure is after that helper returns, in CI, with no added delays.

## Acceptance criteria

- The cause is stated from evidence: what replaces the message element after the menu opens, and whether Campfire (`vendor/campfire/v1.5.13`) replaces it at the same point.
- If trails renders or broadcasts the message differently from Campfire or turbo-rails, that difference is converged in the package or app code.
- The test passes repeatedly with the replacement forced to arrive after the menu opens, or the story states why Campfire has the same race.
- No retry, sleep, skip or longer timeout, and no test renamed.
