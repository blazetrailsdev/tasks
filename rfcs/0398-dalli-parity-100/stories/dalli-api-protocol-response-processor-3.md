---
title: "dalli: add 14 missing API members in protocol/response_processor.rb (part 3/3)"
status: closed
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-api
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 280
priority: null
pr: null
claim: "2026-12-20T19:20:51Z"
assignee: "dalli-api-protocol-response-processor-2"
blocked-by: null
closed-reason: "Superseded by the RFC 0398 rewrite (2026-12-21): dalli stays a memjs wrapper, the wire layer is excluded from parity, and the gap is re-cut into feature stories measured on trails db4d4aa45b."
---

## Context

`pnpm parity:api --package dalli --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `protocol/response_processor.rb → protocol/response-processor.ts (part 3/3)`
  - cas_from_tokens → casFromTokens
  - stale_from_tokens → staleFromTokens
  - key_from_tokens → keyFromTokens
  - hit_status_from_tokens → hitStatusFromTokens
  - last_access_from_tokens → lastAccessFromTokens
  - ttl_remaining_from_tokens → ttlRemainingFromTokens
  - value_from_tokens → valueFromTokens
  - positional_size → positionalSize
  - check_value_size! → checkValueSizeBang
  - strip_value_terminator! → stripValueTerminatorBang
  - raise_bad_value_terminator → raiseBadValueTerminator
  - read_line → readLine
  - next_line_to_tokens → nextLineToTokens
  - read_data → readData

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package dalli --missing` no longer lists any of them.
