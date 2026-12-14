---
title: "chat-replace-upstream-screenshots"
status: in-progress
updated: 2026-12-13
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11410
claim: "2026-12-13T21:46:04Z"
assignee: "campfire-script-and-performance-tests"
blocked-by: null
closed-reason: null
---

## Context

trails#11290 replaced upstream's logo artwork in `examples/chat/app/assets/images/` (`chat-icon.png`, `logos/app-icon.png`, `logos/app-icon-192.png`). `examples/chat/app/assets/images/screenshots/` still holds upstream's three Android screenshots (`android-chat.png`, `android-dark-mode.png`, `android-sidebar.png`), copied from `vendor/campfire/v1.5.13/app/assets/images/screenshots/`. They show upstream's app, with its name and logo, and the PWA manifest lists them.

## Acceptance criteria

- The three screenshots are retaken from the chat example itself, at the same sizes, or removed along with their PWA manifest entries.
