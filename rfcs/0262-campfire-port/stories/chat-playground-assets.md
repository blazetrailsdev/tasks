---
title: "Chat: serve its prebuilt JavaScript and CSS in the playground preview"
status: in-progress
updated: 2026-12-19
rfc: "0262-campfire-port"
cluster: campfire-app
packages: [examples, browser-runtime, website]
deps: [chat-boots-in-a-playground-tab]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11576
claim: "2026-12-19T16:45:56Z"
assignee: "chat-playground-assets"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design, "Chat in the playground", records the operator's request and rulings of 2026-12-18.

Chat's pages need their JavaScript and CSS: Turbo, the Stimulus controllers under `app/javascript/controllers`, Lexxy's editor, and the stylesheets, built by Vite (`examples/chat/package.json`, `build:assets`; layouts use the `vite*` helpers since trails#11410). `config/vite.json` has output settings for `development` and `test` only. The operator ruled that chat's JavaScript and CSS are built ahead for the playground; they are not rebuilt in the tab. `chat-boots-in-a-playground-tab` adds the `playground` entry to `config/vite.json` and runs the build, so the layout renders; this story makes the built files load and work in the preview.

## Acceptance criteria

- [ ] The preview serves that output, so the layout's `vite*` tags resolve to files that load; the files are fetched only when chat is opened
- [ ] In the unlisted chat example, in Chromium: Stimulus controllers connect, every stylesheet applies, the Lexxy composer sends a message, and the message appears on the sender's page by Turbo Stream over Action Cable
- [ ] Files under `app/javascript` (stylesheets included) open read-only in the editor, with a notice that they are built ahead and that edits there apply only to a local build; views, models and controllers stay editable and live
