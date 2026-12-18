---
title: "dalli: add 16 missing API members across 2 files"
status: draft
updated: 2026-12-18
rfc: "0000-package-parity-true-up"
cluster: dalli-api
packages:
  - "dalli"
deps: []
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

- `protocol/held_replies.rb → protocol/held-replies.ts`
  - initialize → constructor
  - counting? → isCounting
  - count_lines → countLines
  - reset_accounting → resetAccounting
  - read_from → readFrom
  - empty? → isEmpty
  - bytesize → bytesize
  - next_line_length → nextLineLength
  - take → take
  - clear → clear
  - compact → compact
  - check → check
  - check_reply → checkReply
  - line_too_long! → lineTooLongBang
- `protocol/key_regularizer.rb → protocol/key-regularizer.ts`
  - encode → encode
  - decode → decode

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package dalli --missing` no longer lists any of them.
