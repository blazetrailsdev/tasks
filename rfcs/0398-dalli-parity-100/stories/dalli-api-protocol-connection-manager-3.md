---
title: "dalli: add 16 missing API members in protocol/connection_manager.rb (part 3/3)"
status: closed
updated: 2026-12-21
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
blocked-by: null
closed-reason: "Superseded by the RFC 0398 rewrite (2026-12-21): dalli stays a memjs wrapper, the wire layer is excluded from parity, and the gap is re-cut into feature stories measured on trails db4d4aa45b."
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
