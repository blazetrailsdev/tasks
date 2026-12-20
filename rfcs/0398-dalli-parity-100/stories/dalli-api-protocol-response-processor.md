---
title: "dalli: add 16 missing API members in protocol/response_processor.rb (part 1/3)"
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
