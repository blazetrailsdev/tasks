---
title: "chunky-png: add 7 missing API members across 2 files"
status: blocked
updated: 2026-12-19
rfc: "0396-package-parity-true-up"
cluster: chunky-png-api
packages:
  - "chunky-png"
deps:
  - chunky-png-port-png-decoding-and-image-from-datastream
deps-rfc: []
est-loc: 140
priority: null
pr: trails#11586
claim: "2026-12-19T21:10:20Z"
assignee: "chunky-png-api-missing-datastream-and-more"
blocked-by: "Image.from_datastream needs Canvas.from_datastream (png_decoding.rb, unported per trails#11229); tracked by chunky-png-port-png-decoding-and-image-from-datastream. Datastream members shipped in trails#11586."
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
