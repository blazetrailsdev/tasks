---
title: "chunky-png: port the PNG decode path and its specs"
status: closed
updated: 2026-12-07
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "PERMANENT: operator ruled on 2026-12-07 (trails#11229) that chunky-png is scoped to the path rqrcode's PNG export reaches; this file is listed in packages/chunky-png/parity/unported-files.ts."
---

## Context

The rqrcode-export-png PR vendors chunky_png 1.4.0 (`vendor/chunky_png/v1.4.0/`) and ports only the encode path
`RQRCode::Export::PNG#as_png` reaches, into `packages/chunky-png`. The decode path is unported:

- `vendor/chunky_png/v1.4.0/lib/chunky_png/canvas/png_decoding.rb` (40 methods, `from_blob` / `from_file` /
  `from_io` / `from_datastream` and the `decode_png_*` family).
- `canvas/stream_importing.rb`, `canvas/data_url_importing.rb`.
- `datastream.rb`: `from_blob`, `from_string`, `from_file`, `from_io`, `verify_signature!`, `imagedata`.
- `chunk.rb`: `Chunk.read`, `read_bytes`, `verify_crc!`, every chunk class's `self.read`, `CHUNK_TYPES`,
  `Transparency#palette_alpha_channel` / `truecolor_entry` / `grayscale_entry`, `ImageData.combine_chunks`,
  `Physical`, `InternationalText`.
- `palette.rb`: `Palette.from_chunks`. `image.rb`: `Image.from_datastream`.

ruby-compat's `unpack` needs the `N`, `n`, `a`, `Z` directives these bodies read (the PR added them to `pack`
only, `packages/ruby-compat/lib/array.ts`).

## Acceptance criteria

- Each method above is ported line for line into the file `pnpm parity:api --package chunky-png` expects.
- `spec/chunky_png/datastream_spec.rb`, `spec/chunky_png/canvas/png_decoding_spec.rb`,
  `spec/chunky_png/canvas/stream_importing_spec.rb`, `spec/chunky_png/canvas/data_url_importing_spec.rb` and
  `spec/png_suite_spec.rb` are ported with their spec names verbatim, reading the vendored fixtures.
