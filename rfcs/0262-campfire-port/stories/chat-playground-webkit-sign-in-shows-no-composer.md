---
title: "chat-playground-webkit-sign-in-shows-no-composer"
status: in-progress
updated: 2026-12-21
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11666
claim: "2026-12-21T13:13:30Z"
assignee: "chat-playground-memory-avatars-file-not-found"
blocked-by: null
closed-reason: null
---

# Playground chat: on WebKit, signing back in never shows the composer

## Context

With the in-memory fallback on `@sqlite.org/sqlite-wasm` (FTS5), chat boots in a
WebKit playground tab, and the smoke's chat section
(`packages/website/playground/scripts/smoke.mjs`) passes on WebKit through
"chat's built-ahead files open read-only". The next step signs out
(`DELETE /session`), signs in as `mara@example.com`, and waits for
`#composer, [data-controller~=composer]` in the preview. On WebKit the runtime logs
`POST /session → 302` and then a `200`, but the composer never shows (60 s
timeout). Chromium passes the same step. The smoke skips the rest of the chat
section on WebKit, and the skip names this story.

## Acceptance criteria

- The cause is found and fixed: after signing back in on WebKit, the room page
  shows its composer.
- The smoke's WebKit skip in the chat section is removed, and the whole section
  passes on WebKit.
