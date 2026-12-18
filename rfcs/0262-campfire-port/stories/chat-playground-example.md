---
title: "Playground: offer the chat app as an example with its seed"
status: ready
updated: 2026-12-18
rfc: "0262-campfire-port"
cluster: campfire-app
packages: [website, examples]
deps: [chat-seed-data, chat-playground-environment, chat-playground-assets]
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Operator request, 2026-12-18: the chat app appears in the website playground with enough seed data to feel like a chat that is in use. Rulings the same day: the playground runs `examples/chat` itself, not a trimmed copy; the seed is small (about 500 messages); the stories live in RFC 0262.

The playground's examples are listed in `packages/website/playground/src/host/examples.ts` (`EXAMPLES`), loaded from source by `src/host/templates.ts`, split into their own chunks by `vite.config.ts` (`STARTER_SOURCES`), and shipped with a seeded database image built by `scripts/images.ts` (`STARTERS`). The blog is loaded straight from `examples/browser-sqlite`, which is the precedent for loading `examples/chat` without a copy. `pnpm playground:smoke` walks each example. The draft `playground-writebook-example` (RFC 0368) asks the same for Writebook and lists the same gaps; this story does not depend on it.

## Acceptance criteria

- [ ] "Chat" appears in the New app dialog, with a blurb, opening a sensible first file and the room list as the first page
- [ ] Its files come from `examples/chat` (app, config, db, lib and the nested packages), not a copy under `playground/templates`
- [ ] Its database image is built from `db/seeds.ts` in the `playground` environment; **Reset database** restores the seed
- [ ] The preview opens signed in as a seeded user, and the page or blurb names how to sign in as another seeded user
- [ ] Sending a message in one playground tab shows in a second preview of the same app without a reload, as far as the in-tab transport allows; if two tabs cannot share it, the PR says so and the smoke test covers one tab
- [ ] `pnpm playground:smoke` covers chat: boot, sign-in, open a room, send a message, see it appear, upload an image; on Chromium, Firefox and WebKit
- [ ] Opening chat downloads no more than the size recorded in the PR (chat's chunks plus its image), and the site stays within `scripts/ci/site-size-budget.sh`
- [ ] `packages/website/playground/README.md` describes the chat example and what it exercises, as it does for the blog and Bookshelf
