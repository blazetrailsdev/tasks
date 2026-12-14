---
title: "second-turbo-append-closes-an-open-message-menu"
status: closed
updated: 2026-12-14
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-14T18:56:04Z"
assignee: "electron-writebook-serves-assets-through-vite"
blocked-by: null
closed-reason: "Operator ruling 2026-12-14: keep upstream behaviour. Ruby Campfire v1.5.13, driven with Playwright, also closes the open menu on the second append (4 of 4 runs), so there is nothing to converge."
---

## Context

Found while tracing `chat-reveal-message-actions-menu-not-open-under-slow-frames` (trails#11392). A sent message is appended to the sender's page twice: by the `create.turbo_stream` response and by `broadcast_append_to`. Both carry the same element id, so Turbo's second append removes the first `.message` element and inserts a new one.

Recorded with a MutationObserver and a `toggle` listener under slowed frames: click on the options button, `toggle DETAILS open=true`, then `- message_N` / `+ message_N`. The `<details>` the user opened belonged to the removed element, so the new message's menu is closed. The gap between the appends is normally about 60 ms; `nextEventLoopTick` in `ScrollManager` widens it on a slow page.

Vendored Campfire has the same double append (`vendor/campfire/v1.5.13`, `messages_controller.rb` `create` with `messages/create.turbo_stream.erb`), so the port is faithful and the race is upstream behavior. trails#11392 made the test helper wait as the Ruby helper does; it does not remove the race.

## Acceptance criteria

- Run the vendored Ruby app, or its system test under the same slowed frames, and state whether the opened menu closes there too.
- If it does not, find and converge the difference in the port. If it does, get an operator ruling on keeping upstream's behavior and close with it.
