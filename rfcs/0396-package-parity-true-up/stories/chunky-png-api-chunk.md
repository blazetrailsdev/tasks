---
title: "chunky-png: add 12 missing API members in chunk.rb (part 1/2)"
status: in-progress
updated: 2026-12-19
rfc: "0396-package-parity-true-up"
cluster: chunky-png-api
packages:
  - "chunky-png"
deps: []
deps-rfc: []
est-loc: 240
priority: null
pr: trails#11581
claim: "2026-12-19T20:45:04Z"
assignee: "chunky-png-api-canvas-resampling"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package chunky-png --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `chunk.rb → chunk.ts (part 1/2)`
  - read → read
  - palette_alpha_channel → paletteAlphaChannel
  - truecolor_entry → truecolorEntry
  - grayscale_entry → grayscaleEntry
  - combine_chunks → combineChunks
  - ppux → ppux
  - ppux= → setPpux
  - ppuy → ppuy
  - ppuy= → setPpuy
  - unit → unit
  - unit= → setUnit
  - dpix → dpix

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package chunky-png --missing` no longer lists any of them.
