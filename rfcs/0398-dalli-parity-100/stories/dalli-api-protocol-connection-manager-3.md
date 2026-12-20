---
title: "dalli: add 16 missing API members in protocol/connection_manager.rb (part 3/3)"
status: ready
updated: 2026-12-18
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
claim: null
assignee: null
blocked-by: null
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
