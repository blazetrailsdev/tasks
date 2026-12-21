---
title: "chat-seed-under-ten-seconds"
status: claimed
updated: 2026-12-21
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 9
pr: null
claim: "2026-12-21T01:20:51Z"
assignee: "unread-rooms-system-test-misses-unread-mark"
blocked-by: null
closed-reason: null
---

# Chat: bin/trails db:seed loads the seed in under 10 seconds

## Context

`chat-seed-data` added `examples/chat/db/seeds.ts` (495 messages, 115 boosts, 11 users,
10 rooms, through the app's models). On a development database `bin/trails db:seed`
takes about 18 s wall time: about 5 s to boot (`bin/trails runner 'null'` alone is 4.7 s)
and about 13 s seeding. A CPU profile shows no single hot spot: roughly 20 ms per
`Message.createWithAttachmentBang` (insert, rich text, search index, room touch,
`Room#receive`'s unread update) plus about 3 s enqueuing `Room::PushMessageJob` into
Solid Queue (measured by swapping the adapter to `:test`). The seed already runs inside
`ApplicationRecord.logger.silence`, which removed about 4 s of verbose query logging.

## Acceptance criteria

- [ ] `bin/trails db:seed` on a freshly loaded development schema finishes in under 10 seconds
- [ ] The speedup is in the framework (per-record save and enqueue cost), not in the seed bypassing models
