---
title: "chunky-png: add 12 missing API members in color.rb (part 2/2)"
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

- `color.rb → color.ts (part 2/2)`
  - to_grayscale → toGrayscale
  - fade → fade
  - decompose_color → decomposeColor
  - alpha_decomposable? → isAlphaDecomposable
  - decompose_alpha → decomposeAlpha
  - decompose_alpha_component → decomposeAlphaComponent
  - decompose_alpha_components → decomposeAlphaComponents
  - to_hsv → toHsv
  - to_hsb → toHsb
  - to_hsl → toHsl
  - hue_and_chroma → hueAndChroma
  - euclidean_distance_rgba → euclideanDistanceRgba

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package chunky-png --missing` no longer lists any of them.
