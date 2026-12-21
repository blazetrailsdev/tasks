---
title: "dalli: add 8 missing API members in protocol/response_buffer.rb"
status: closed
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-api
packages:
  - "dalli"
deps:
  - port-dalli-protocol-layer-and-drop-memjs
deps-rfc: []
est-loc: 160
priority: null
pr: null
claim: "2026-12-20T15:20:53Z"
assignee: "dalli-api-protocol-connection-manager-3"
blocked-by: null
closed-reason: "Superseded by the RFC 0398 rewrite (2026-12-21): dalli stays a memjs wrapper, the wire layer is excluded from parity, and the gap is re-cut into feature stories measured on trails db4d4aa45b."
---

## Context

`pnpm parity:api --package dalli --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `protocol/response_buffer.rb → protocol/response-buffer.ts`
  - raw= → raw
  - initialize → constructor
  - read → read
  - process_single_getk_response → processSingleGetkResponse
  - reset → reset
  - ensure_ready → ensureReady
  - clear → clear
  - in_progress? → isInProgress

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package dalli --missing` no longer lists any of them.
