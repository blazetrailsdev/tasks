---
title: "chunky-png: add 13 missing API members in color.rb (part 1/2)"
status: draft
updated: 2026-12-18
rfc: "0000-package-parity-true-up"
cluster: chunky-png-api
packages:
  - "chunky-png"
deps: []
deps-rfc: []
est-loc: 260
priority: null
pr: null
claim: null
assignee: null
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
