---
title: "chat-reveal-message-actions-menu-not-open-under-slow-frames"
status: in-progress
updated: 2026-12-13
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11392
claim: "2026-12-13T02:19:58Z"
assignee: "adapter-lock-fallback-thread-arm-and-overlap"
blocked-by: null
closed-reason: null
---

## Context

Seen once while verifying trails#11385, in a temporary stress copy of "editing a message with a mention keeps the mention" (`examples/chat/test/system/composer.test.ts`). The stress copy delayed every `requestAnimationFrame` by 300ms and every 50ms `setTimeout` by 800ms, on 2 CPUs. It failed 1 of 3 times that test ran under those delays with the trails#11385 helper. It has not been seen in CI or without the artificial delays.

The mention had been sent and asserted. `revealMessageActions` (`examples/chat/test/application-system-test-case.ts:131-140`) then timed out waiting for `.message__boost-btn` to be visible.

The cause is not established. Untested candidates:

- The click lands while the pending message is being replaced by the broadcast one, or while `#positionLastMessage` moves it (`app/javascript/controllers/messages_controller.js`), so the opened `<details>` closes or is replaced.
- The helper differs from `vendor/campfire/v1.5.13/test/test_helpers/system_test_helper.rb:43-49`: it checks `isVisible()` once, where Ruby's `find(".message__options-btn").click` waits for a visible button before rescuing to hover and click.

## Acceptance criteria

- The cause is stated from evidence (record the options menu's open state and the message element's identity at the click), or the story closes `FALSIFIED:` if it is only an artifact of the delays.
- `revealMessageActions` follows `system_test_helper.rb:43-49`, including the wait in `find`.
- No retry, sleep, skip or longer timeout, and no test renamed.
