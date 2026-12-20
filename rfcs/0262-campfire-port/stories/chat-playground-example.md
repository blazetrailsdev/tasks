---
title: "Playground: offer the chat app as an example, opened signed in with fresh dates"
status: in-progress
updated: 2026-12-20
rfc: "0262-campfire-port"
cluster: campfire-app
packages: [website, examples]
deps:
  - chat-playground-assets
  - playground-image-builder-boots-the-app
  - chat-playground-firefox-csp-blocks-assets
  - chat-playground-in-memory-fallback-has-fts5
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11611
claim: "2026-12-20T02:20:49Z"
assignee: "chat-playground-example"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design, "Chat in the playground", records the operator's request and rulings of 2026-12-18.

The playground's examples are listed in `packages/website/playground/src/host/examples.ts` (`EXAMPLES`), loaded by `src/host/templates.ts`, split into their own chunks by `vite.config.ts` (`STARTER_SOURCES`), and shipped with a database image built by `scripts/images.ts`. `pnpm playground:smoke` walks each example. Each tab runs its own runtime, so two tabs are two separate apps; the Share app guest view (`src/share/guest.ts`) is the playground's way to reach one app from a second client. The draft `playground-writebook-example` (RFC 0368) lists the same gaps for Writebook; this story does not depend on it.

## Acceptance criteria

- [ ] The unlisted chat example from `chat-boots-in-a-playground-tab` becomes "Chat" in the New app dialog, with a blurb, a sensible first file, and the room list as its first page
- [ ] When the app is first opened, and after **Reset database**, every seeded timestamp is shifted by the same amount so the newest message is from the current time; the shift is done in the tab, and a test checks it
- [ ] The preview opens signed in as the first seeded user, and the blurb names how to sign in as another seeded user
- [ ] `pnpm playground:smoke` covers chat on Chromium, Firefox and WebKit: boot, open a room, send a message and see it appear on the same page through Action Cable, upload an image and see it
- [ ] Where Share app is configured, a guest sees a message the host sends without a reload, checked by hand and recorded in the PR; the smoke test does not cover it
- [ ] Opening chat for the first time transfers at most 15 MB (compressed) of chat's chunks, assets and database image, measured in the smoke test, which fails above it; the site stays within `scripts/ci/site-size-budget.sh`
- [ ] `packages/website/playground/README.md` describes the chat example and what it exercises, as it does for the blog and Bookshelf
