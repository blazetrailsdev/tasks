---
title: "unread-rooms-system-test-misses-unread-mark"
status: in-progress
updated: 2026-12-21
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 2
pr: trails#11651
claim: "2026-12-21T01:20:51Z"
assignee: "unread-rooms-system-test-misses-unread-mark"
blocked-by: null
closed-reason: null
---

## Context

`examples/chat/test/system/unread-rooms.test.ts:60` (`UnreadRoomsTest > sending messages between two users`) failed in Chat System Tests on trails#11605 (run 50570598476, job 156041613200): `assertRoomUnread(page, designersRoom)` timed out (`expected 0 to be greater than 0`). The PR only touches `scripts/ci/ar-shard-queue.mts`. Rails: `vendor/campfire/v1.5.13/test/system/unread_rooms_test.rb:8`.

The unread notice comes from `BroadcastUnreadRoomJob` → `Message#broadcastUnreadRoom` (`examples/chat/app/models/message/broadcasts.ts:19`), which sends it to the room's unread-or-connected memberships. The trails test adds `kevin.locator(".message__body", { hasText: "Talking to myself?" }).waitFor()` inside `performEnqueuedJobs`, which Rails does not have. The append broadcast that resolves it fires before `broadcastUnreadRoomLater` enqueues the job (`broadcasts.ts:9-12`), so the second message's job can fall outside the block. That alone does not explain the miss, because the first message's job should still reach jz. The root cause is not identified.

Local repro attempt: with `TRAILS_SYSTEM_TESTS=1`, the test fails earlier, at `signIn` (Designers link never shows; Vite dependency scan errors), so a local asset setup issue masks it.

## Acceptance criteria

- The root cause of the missing unread mark is identified and fixed.
- The test passes reliably in Chat System Tests, with no skip or longer timeout.
- The trails-only `waitFor` is removed, or justified, against the Rails test.
