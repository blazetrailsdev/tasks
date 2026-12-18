---
title: "dalli: add 14 missing API members in protocol/response_processor.rb (part 3/3)"
status: ready
updated: 2026-12-18
rfc: "0396-package-parity-true-up"
cluster: dalli-api
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 280
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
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
