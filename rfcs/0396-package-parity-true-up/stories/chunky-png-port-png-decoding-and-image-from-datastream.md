---
title: "chunky-png-port-png-decoding-and-image-from-datastream"
status: done
updated: 2026-12-21
rfc: "0396-package-parity-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11658
claim: "2026-12-21T11:50:50Z"
assignee: "chunky-png-port-png-decoding-and-image-from-datastream"
blocked-by: null
closed-reason: null
---

## Context

`Image.from_datastream` (`vendor/chunky_png/v1.4.0/lib/chunky_png/image.rb:73`) calls `super`, `Canvas.from_datastream` in `vendor/chunky_png/v1.4.0/lib/chunky_png/canvas/png_decoding.rb` (~500 lines: `from_blob`, `from_file`, `from_io`, `from_datastream`, `decode_png_pixelstream`, the per-color-mode decoders and the `decode_png_resample_*` helpers). trails has no `packages/chunky-png/lib/canvas/png-decoding.ts`. `Datastream.from_io` and `Chunk.read` landed with chunky-png-api-missing-datastream-and-more and are the input this needs.

## Acceptance criteria

- [ ] Port `ChunkyPNG::Canvas::PNGDecoding` to `packages/chunky-png/lib/canvas/png-decoding.ts`, mixed into `Canvas`.
- [ ] Port `Image.fromDatastream` (`image.rb:73`).
- [ ] Port the `png_decoding_spec.rb` tests that do not need missing resource files.
- [ ] `pnpm parity:api --package chunky-png --missing` no longer lists `from_datastream`.
