---
title: "Chat: serve its Vite-built JavaScript and CSS in the playground preview"
status: ready
updated: 2026-12-18
rfc: "0262-campfire-port"
cluster: campfire-app
packages: [examples, browser-runtime, website]
deps: [playground-runtime-loads-chat-packages]
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Operator request, 2026-12-18: the chat app appears in the website playground with enough seed data to feel like a chat that is in use. Rulings the same day: the playground runs `examples/chat` itself, not a trimmed copy; the seed is small (about 500 messages); the stories live in RFC 0262.

Chat's pages need their JavaScript and CSS: Turbo, the Stimulus controllers under `app/javascript/controllers`, Lexxy's editor, and the stylesheets, built by Vite (`examples/chat/package.json`, `build:assets`; `config/vite.json`; layouts use the `vite*` helpers since trails#11410). The playground preview serves what the app renders, and none of the current examples has a Vite build. Turbo already loads in the preview (`playground-loads-action-cable-and-turbo`).

## Acceptance criteria

- [ ] The playground build runs chat's Vite build and serves its output in the preview, so the layout's `vite*` tags resolve to files that load
- [ ] Stimulus controllers connect, the Lexxy composer loads and sends a message, and every stylesheet applies, in Chromium, Firefox and WebKit
- [ ] Turbo Streams from Action Cable update the page in the preview
- [ ] Editing a file under `app/javascript` or a stylesheet either rebuilds in the tab or shows, in the editor, that this file is built ahead and the change applies at the next playground build; the PR says which, and why
- [ ] The bundle is loaded only when chat is opened
