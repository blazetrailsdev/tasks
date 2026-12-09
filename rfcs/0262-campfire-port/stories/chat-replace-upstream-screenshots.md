---
title: "chat-replace-upstream-screenshots"
status: ready
updated: 2026-12-09
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#11290 replaced upstream's logo artwork in `examples/chat/app/assets/images/` (`chat-icon.png`, `logos/app-icon.png`, `logos/app-icon-192.png`). `examples/chat/app/assets/images/screenshots/` still holds upstream's three Android screenshots (`android-chat.png`, `android-dark-mode.png`, `android-sidebar.png`), copied from `vendor/campfire/v1.5.13/app/assets/images/screenshots/`. They show upstream's app, with its name and logo, and the PWA manifest lists them.

## Acceptance criteria

- The three screenshots are retaken from the chat example itself, at the same sizes, or removed along with their PWA manifest entries.
