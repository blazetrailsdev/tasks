---
title: "dalli: add 16 missing API members in protocol/response_processor.rb (part 1/3)"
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

- `protocol/response_processor.rb → protocol/response-processor.ts (part 1/3)`
  - initialize → constructor
  - meta_get_with_value → metaGetWithValue
  - meta_get_with_value_and_cas → metaGetWithValueAndCas
  - meta_get_without_value → metaGetWithoutValue
  - meta_get_with_metadata → metaGetWithMetadata
  - build_metadata_result → buildMetadataResult
  - parse_value_from_tokens → parseValueFromTokens
  - meta_set_with_cas → metaSetWithCas
  - meta_set_append_prepend → metaSetAppendPrepend
  - meta_delete → metaDelete
  - decr_incr → decrIncr
  - stats → stats
  - flush → flush
  - reset → reset
  - version → version
  - consume_all_responses_until_mn → consumeAllResponsesUntilMn

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package dalli --missing` no longer lists any of them.
