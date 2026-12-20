---
title: "dalli: add 16 missing API members in protocol/connection_manager.rb (part 2/3)"
status: blocked
updated: 2026-12-20
rfc: "0398-dalli-parity-100"
cluster: dalli-api
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 320
priority: null
pr: null
claim: "2026-12-20T11:50:51Z"
assignee: "dalli-api-pipelined-deleter"
blocked-by: "Waits on port-dalli-protocol-layer-and-drop-memjs (operator decision): needs Dalli::Protocol::Meta (pipelined_delete/pipelined_set/finish_*), KeyGrouping, Ring#lock, Meta::ResponseProcessor and the raw-socket ConnectionManager, none of which exist over memjs on origin/main (packages/dalli/lib/protocol/connection-manager.ts wraps memjs.Server)."
closed-reason: null
---

## Context

`pnpm parity:api --package dalli --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `protocol/connection_manager.rb → protocol/connection-manager.ts (part 2/3)`
  - read_available → readAvailable
  - held_replies? → isHeldReplies
  - reconnect_on_fork → reconnectOnFork
  - fork_detected? → isForkDetected
  - timed_tls_operation → timedTlsOperation
  - limit_to_deadline → limitToDeadline
  - restore_timeout → restoreTimeout
  - timeout_error? → isTimeoutError
  - deadline_exceeded! → deadlineExceededBang
  - flush_write_buffer → flushWriteBuffer
  - write_blocking → writeBlocking
  - send_while_reading → sendWhileReading
  - send_chunks_while_reading → sendChunksWhileReading
  - send_chunk_while_reading → sendChunkWhileReading
  - count_lines_sent → countLinesSent
  - wait_to_send → waitToSend

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package dalli --missing` no longer lists any of them.
