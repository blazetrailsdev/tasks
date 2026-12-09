---
title: "chat: replace upstream's Campfire logo artwork"
status: in-progress
updated: 2026-12-09
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#11290
claim: "2026-12-09T13:03:44Z"
assignee: "action-text-content-load-hook-fires-before-to-prepare"
blocked-by: null
closed-reason: null
---

## Context

`examples/chat` was renamed from campfire to distance the example from the
Campfire trademark (trails#10888). The app still ships upstream's artwork:
`examples/chat/app/assets/images/campfire-icon.png` (from
`vendor/campfire/.../app/assets/images/campfire-icon.png`), referenced by the
layout, PWA manifest and notification icon.

## Acceptance criteria

- The icon is replaced with original artwork and renamed (`chat-icon.png`).
- Every reference (views, `pwa/manifest.json.tse`, web-push payloads) points at it.
- No 37signals/Campfire artwork remains under `examples/chat/app/assets`.
