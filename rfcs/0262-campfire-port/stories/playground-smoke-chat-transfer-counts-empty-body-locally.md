---
title: "Playground smoke counts chat's image as an empty body outside CI"
status: in-progress
updated: 2026-12-24
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11813
claim: "2026-12-24T17:16:05Z"
assignee: "playground-dev-server-reloads-during-first-chat-boot"
blocked-by: null
closed-reason: null
---

## Context

`packages/website/playground/scripts/smoke.mjs:1404` fails when opening chat counts under
1 MB (`chatBytes`). On the operator's Linux machine, `CI=1 pnpm --filter @blazetrails/website run
playground:smoke` (dev server, Chromium) always stops there with "opening chat counted only 20
bytes; the transfer was not measured", so the chat checks after it never run locally.

Found during trails#11705. It is not caused by that PR: it failed the same way on 8.1.401 (twice)
and on the base commit 59e0fdb734 with the 8.0.200 pins. The same smoke passes in CI.

What is known:

- With that one check removed, the per-URL table lists a single request:
  `0 KB in 1 request(s): http://localhost:4179/images/chat.sqlite`.
- 20 bytes is the gzip size of an empty buffer. The `requestfinished` handler (`smoke.mjs:160`)
  turns a missing or failed `response.body()` into `Buffer.alloc(0)`, so a failed read is counted
  as a 20-byte response and its error is dropped.
- `/starter-chat-` and `/vite-playground/`, the handler's other URL patterns, matched nothing in
  that run.

Not known: why the body is empty here and not in CI.

Also seen once, in the run without that check: after the share-guest checks, a page failed to boot
with "Failed to fetch dynamically imported module: .../activerecord/dist/connection-adapters/sqlite3-adapter.js"
and the smoke timed out waiting for `Running`. It was not investigated.

## Acceptance criteria

- [ ] ~~The reason `/images/chat.sqlite` reads as empty on a developer machine is identified.~~
      Waived by the operator on 2026-12-24, for trails#11813. The empty read could not be reproduced:
      the image read in full in every run that reached it, on main with Playwright 1.66 and 1.60 and
      in shortened runs on 59e0fdb734. A failed or empty read now logs its reason.
- [ ] A failed or empty body read reports its URL and error, and is not counted as 20 bytes.
- [ ] `playground:smoke` gets past the transfer check locally on Linux and still enforces
      `CHAT_BUDGET` in CI.
