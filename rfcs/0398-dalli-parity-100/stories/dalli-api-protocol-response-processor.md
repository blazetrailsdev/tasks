---
title: "dalli: add 16 missing API members in protocol/response_processor.rb (part 1/3)"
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
