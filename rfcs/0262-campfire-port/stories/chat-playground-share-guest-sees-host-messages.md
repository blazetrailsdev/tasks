---
title: "Playground chat: a Share app guest sees the host's messages without a reload"
status: in-progress
updated: 2026-12-21
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: 8
pr: trails#11682
claim: "2026-12-21T16:51:03Z"
assignee: "playground-firefox-reload-loses-opfs-db"
blocked-by: null
closed-reason: null
---

## Context

trails#11611 shipped Chat as a playground example. The operator ruled (2026-12-20) that its Share app criterion is dropped from `chat-playground-example`: a guest must see a message the host sends without a reload. The guest view is `packages/website/playground/src/share/guest.ts`. Guest requests go through their own cookie jar (`guestJar` in `packages/browser-runtime/lib/main.ts`). The chat smoke section is in `packages/website/playground/scripts/smoke.mjs`. A local signaling server (`signaling/local.ts`) runs only when the smoke test runs in dev mode on Chromium.

## Acceptance criteria

- [ ] With Share app configured, a guest signed in to chat sees a message the host sends in the same room appear without a reload, through Action Cable over the share channel
- [ ] Checked, and the result recorded in the PR; the check is scripted in `pnpm playground:smoke` on Chromium against the local signaling server if that is feasible
