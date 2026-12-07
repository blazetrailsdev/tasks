---
title: "chunky-png: port canvas operations, drawing, geometry and the rest of Color, with specs"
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
`RQRCode::Export::PNG#as_png` reaches, into `packages/chunky-png`. The canvas manipulation surface is unported:

- `lib/chunky_png/canvas/operations.rb` (31), `canvas/drawing.rb` (9), `canvas/masking.rb` (3),
  `canvas/stream_exporting.rb` (5), `canvas/data_url_exporting.rb` (1),
  `canvas/resampling.rb` `resample_bilinear` / `resample_bilinear!`.
- `point.rb`, `vector.rb`, `dimension.rb` and `ChunkyPNG.Point` / `Vector` / `Dimension`; then
  `Canvas#dimension`, `include_point?` / `include?`, and `Canvas#inspect` (needs `Color.to_hex`).
- `color.rb`: `from_rgb_stream`, `from_rgba_stream`, `from_hsv` / `from_hsb` / `from_hsl`,
  `cylindrical_to_cubic`, `int8_mult`, `compose*`, `blend`, `interpolate_quick`, `grayscale_teint`,
  `to_grayscale`, `fade`, `decompose_*`, `alpha_decomposable?`, `to_hex`, `to_hsv` / `to_hsb` / `to_hsl`,
  `hue_and_chroma`, `euclidean_distance_rgba`, `MAX_EUCLIDEAN_DISTANCE_RGBA`.
- `rmagick.rb` is RMagick interop; decide port or permanent skip with the operator.

## Acceptance criteria

- Each method above is ported line for line; `pnpm parity:api --package chunky-png` reaches 100% apart from
  any operator-ruled permanent rows.
- `spec/chunky_png/canvas/operations_spec.rb`, `drawing_spec.rb`, `masking_spec.rb`, `resampling_spec.rb`,
  `stream_exporting_spec.rb`, `data_url_exporting_spec.rb`, `adam7_interlacing_spec.rb`,
  `png_encoding_spec.rb`, and `spec/chunky_png/{color,point,vector,dimension,image,canvas}_spec.rb` and
  `spec/chunky_png_spec.rb` are ported with their spec names verbatim.
