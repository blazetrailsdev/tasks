---
title: "dalli: add 16 missing API members in protocol/response_processor.rb (part 2/3)"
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
claim: "2026-12-20T19:20:51Z"
assignee: "dalli-api-protocol-response-processor-2"
blocked-by: "Blocked on port-dalli-protocol-layer-and-drop-memjs (operator decision 2026-12-10 keeps Protocol::Meta and the socket layer out of the port; trails' dalli runs over memjs). No packages/dalli/lib/protocol/response-processor.ts exists and part 1 (dalli-api-protocol-response-processor) is blocked the same way; test_network.rb drives the raw socket/SSL ConnectionManager. Unblock when the operator approves porting that layer."
closed-reason: null
---

## Context

`pnpm parity:api --package dalli --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `protocol/response_processor.rb → protocol/response-processor.ts (part 2/3)`
  - pipelined_delete_non_deletions → pipelinedDeleteNonDeletions
  - getk_response_from_buffer → getkResponseFromBuffer
  - va_response_from_buffer → vaResponseFromBuffer
  - unmarshal_failed → unmarshalFailed
  - take_unmarshal_error → takeUnmarshalError
  - retrieve → retrieve
  - flag_int_at → flagIntAt
  - flag_int → flagInt
  - error_on_unexpected! → errorOnUnexpectedBang
  - raise_unexpected! → raiseUnexpectedBang
  - bitflags_from_tokens → bitflagsFromTokens
  - size_from_va_line → sizeFromVaLine
  - bitflags_from_va_line → bitflagsFromVaLine
  - key_from_va_line → keyFromVaLine
  - base64_flag_in_line? → isBase64FlagInLine
  - flag_from_line → flagFromLine

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package dalli --missing` no longer lists any of them.
