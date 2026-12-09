---
title: "campfire-vips-loader-policy-test-on-wasm-vips"
status: ready
updated: 2026-12-09
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/campfire/v1.5.13/test/lib/vips_loader_policy_test.rb` (17 tests) pins which libvips loader
`Vips.vips_foreign_find_load(path)` selects for each file type under Campfire's loader policy
(`config/initializers/vips.rb`, ported at `examples/campfire/config/initializers/vips.ts`), and that the
`openslideload`, `fitsload`, `matload`, `niftiload`, `dcrawload` and `vipsload` operations raise
"operation is blocked".

trails' vips backend is npm `wasm-vips` (packages/image-processing/CLAUDE.md). Its `vips` export has no
`vips_foreign_find_load` binding, and its `Image` class has no magick, openslide, fits, mat, nifti or dcraw
loaders (it has heif, jpeg, png, gif, tiff, webp, svg, raw and vips). So the positive "loads X" tests have
no call to make, and most "denies X" tests have no operation to block.

## Acceptance criteria

- Either `@blazetrails/image-processing`'s vips binding gains `foreignFindLoad` (and the test ports with the
  loaders wasm-vips ships, the others parked as permanent with an operator ruling), or the operator rules the
  file permanently unportable on wasm-vips.
