---
title: "dalli: add 1 missing API members in protocol/value_compressor.rb"
status: in-progress
updated: 2026-12-20
rfc: "0398-dalli-parity-100"
cluster: dalli-api
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11606
claim: "2026-12-20T01:40:15Z"
assignee: "dalli-api-missing-cache-result-and-more"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package dalli --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `protocol/value_compressor.rb → protocol/value-compressor.ts`
  - compressor_accepts_max_bytes? → isCompressorAcceptsMaxBytes

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package dalli --missing` no longer lists any of them.
