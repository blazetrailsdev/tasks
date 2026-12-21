---
title: "chunky-png: encoding_palette accessor belongs to PNGEncoding, not Canvas"
status: in-progress
updated: 2026-12-21
rfc: "0396-package-parity-true-up"
cluster: null
packages: ["chunky-png"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11652
claim: "2026-12-21T03:20:52Z"
assignee: "chunky-png-encoding-palette-on-png-encoding"
blocked-by: null
closed-reason: null
---

## Context

`ChunkyPNG::Canvas::PNGEncoding` declares `attr_accessor :encoding_palette`
(`vendor/chunky_png/v1.4.0/lib/chunky_png/canvas/png_encoding.rb:28`), so the reader and writer belong to the
module. trails#10956 put the field on `Canvas` instead (`packages/chunky-png/lib/canvas.ts`,
`encodingPalette: Palette | null = null`), because a plain-object module copied by `include()` carries no
instance field. `pnpm parity:api --package chunky-png` scores it against `canvas.rb`.

## Acceptance criteria

- `encoding_palette` / `encoding_palette=` live in `packages/chunky-png/lib/canvas/png-encoding.ts` as the
  module's accessor pair, defined the way other ported `attr_accessor`s on plain-object modules are, and
  `Canvas` no longer declares the field.
- `pnpm parity:api --package chunky-png` credits both against `png_encoding.rb` with no declaration-only row.
