---
title: "chunky-png: add 2 missing API members in canvas/resampling.rb"
status: ready
updated: 2026-12-18
rfc: "0000-package-parity-true-up"
cluster: chunky-png-api
packages:
  - "chunky-png"
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package chunky-png --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `canvas/resampling.rb → canvas/resampling.ts`
  - resample_bilinear! → resampleBilinearBang
  - resample_bilinear → resampleBilinear

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package chunky-png --missing` no longer lists any of them.
