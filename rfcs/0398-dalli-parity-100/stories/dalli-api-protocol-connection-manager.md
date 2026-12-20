---
title: "dalli: add 16 missing API members in protocol/connection_manager.rb (part 1/3)"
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

- `protocol/connection_manager.rb → protocol/connection-manager.ts (part 1/3)`
  - response_buffer= → responseBuffer
  - max_reply_value_bytes= → setMaxReplyValueBytes
  - confirm_in_progress! → confirmInProgressBang
  - quiet_responses_pending? → isQuietResponsesPending
  - mark_quiet_responses_pending! → markQuietResponsesPendingBang
  - clear_quiet_responses_pending! → clearQuietResponsesPendingBang
  - check_deadline! → checkDeadlineBang
  - within_connect_deadline → withinConnectDeadline
  - finish_unanswered_request! → finishUnansweredRequestBang
  - read_line → readLine
  - check_read_size! → checkReadSizeBang
  - read → read
  - read_exact → readExact
  - flush → flush
  - flushed_write → flushedWrite
  - write_request_with_value → writeRequestWithValue

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package dalli --missing` no longer lists any of them.
