---
title: "chunky-png: add 7 missing API members across 2 files"
status: draft
updated: 2026-12-18
rfc: "0000-package-parity-true-up"
cluster: chunky-png-api
packages:
  - "chunky-png"
deps: []
deps-rfc: []
est-loc: 140
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package chunky-png --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `datastream.rb → datastream.ts`
  - imagedata → imagedata
  - from_blob → fromBlob
  - from_string → fromString
  - from_file → fromFile
  - from_io → fromIo
  - verify_signature! → verifySignatureBang
- `image.rb → image.ts`
  - from_datastream → fromDatastream

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package chunky-png --missing` no longer lists any of them.
