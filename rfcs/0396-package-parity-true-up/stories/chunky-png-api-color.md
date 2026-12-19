---
title: "chunky-png: add 13 missing API members in color.rb (part 1/2)"
status: in-progress
updated: 2026-12-19
rfc: "0396-package-parity-true-up"
cluster: chunky-png-api
packages:
  - "chunky-png"
deps: []
deps-rfc: []
est-loc: 260
priority: null
pr: trails#11581
claim: "2026-12-19T20:45:04Z"
assignee: "chunky-png-api-canvas-resampling"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package chunky-png --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `color.rb → color.ts (part 1/2)`
  - from_rgb_stream → fromRgbStream
  - from_rgba_stream → fromRgbaStream
  - from_hsv → fromHsv
  - from_hsb → fromHsb
  - from_hsl → fromHsl
  - cylindrical_to_cubic → cylindricalToCubic
  - int8_mult → int8Mult
  - compose_quick → composeQuick
  - compose_precise → composePrecise
  - compose → compose
  - blend → blend
  - interpolate_quick → interpolateQuick
  - grayscale_teint → grayscaleTeint

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package chunky-png --missing` no longer lists any of them.
