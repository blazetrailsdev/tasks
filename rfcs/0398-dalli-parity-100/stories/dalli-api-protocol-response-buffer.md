---
title: "dalli: add 8 missing API members in protocol/response_buffer.rb"
status: ready
updated: 2026-12-18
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
claim: null
assignee: null
blocked-by: null
closed-reason: null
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
