---
title: "chat-playground-memory-avatars-file-not-found"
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

# Playground chat without OPFS: seeded avatars raise FileNotFoundError

## Context

Without OPFS (WebKit), chat runs on the in-memory fallback
(`packages/browser-runtime/lib/expo-sqlite-memory.ts`, trails#11639). After a fresh
`pnpm playground:smoke` (which rebuilds the templates), the smoke's avatar step
(`packages/website/playground/scripts/smoke.mjs`, "chat's seeded files did not load")
gets 0/11: each avatar request raises `ActiveStorage::FileNotFoundError` from
`packages/activestorage/lib/service/disk-service.ts` `stream`. The image's sqlar
holds 24 `storage/files/...` rows and `active_storage_blobs` has its rows. In the
same run, opening chat counts 26.4 MB of transfer against Chromium's 8.8 MB. Chromium
(OPFS) passes the step. The smoke skips the chat section from the avatar step on
WebKit and names this story.

## Acceptance criteria

- The cause is found: whether the blobs' keys are missing from the image's
  `storage/` files, or the tab's VFS does not serve them, on the in-memory path.
- Chat shows its seeded avatars in a tab without OPFS, and the smoke's WebKit skip
  starts no earlier than the sign-in steps (`chat-playground-webkit-sign-in-shows-no-composer`).
