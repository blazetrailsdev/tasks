---
title: "dalli: add 16 missing API members in protocol/connection_manager.rb (part 3/3)"
status: blocked
updated: 2026-12-20
rfc: "0398-dalli-parity-100"
cluster: dalli-api
packages:
  - "dalli"
deps:
  - port-dalli-protocol-layer-and-drop-memjs
deps-rfc: []
est-loc: 320
priority: null
pr: null
claim: "2026-12-20T15:20:53Z"
assignee: "dalli-api-protocol-connection-manager-3"
blocked-by: "Blocked on port-dalli-protocol-layer-and-drop-memjs (operator decision 2026-12-10 keeps Protocol::Meta and the socket layer out of the port; trails' dalli runs over memjs). These members (meta response parsing, ConnectionManager read/write buffers, Client#set_multi via write_multi_req) need that socket/meta layer; unblock when the operator approves porting it."
closed-reason: null
---

## Context

`pnpm parity:api --package dalli --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `protocol/connection_manager.rb → protocol/connection-manager.ts (part 3/3)`
  - wait_until → waitUntil
  - write_deadline → writeDeadline
  - max_reply_value_bytes → maxReplyValueBytes
  - hold_arrived_replies → holdArrivedReplies
  - held_line → heldLine
  - held_read → heldRead
  - take_held → takeHeld
  - discard_held → discardHeld
  - line_too_long! → lineTooLongBang
  - joined_write_buffer → joinedWriteBuffer
  - joined_parts → joinedParts
  - write_buffer_chunks → writeBufferChunks
  - joined_small_parts → joinedSmallParts
  - discard_write_buffer → discardWriteBuffer
  - read_bytes → readBytes
  - wait_readable! → waitReadableBang

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package dalli --missing` no longer lists any of them.
