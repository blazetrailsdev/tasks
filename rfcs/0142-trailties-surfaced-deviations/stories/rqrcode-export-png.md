---
title: "rqrcode-export-png"
status: in-progress
updated: 2026-12-01
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#10956
claim: "2026-12-01T04:51:38Z"
assignee: "rqrcode-export-png"
blocked-by: null
closed-reason: null
---

## Context

trails#10888 ports rqrcode 3.2.0 (`packages/rqrcode`) except `RQRCode::Export::PNG#as_png`
(`vendor/rqrcode/v3.2.0/lib/rqrcode/export/png.rb:1-133`), which renders through chunky_png
(`require "chunky_png"`, `png.rb:3`). chunky_png is not vendored in `vendor/sources.ts` and has no trails
port, so `parity:api` reports rqrcode at 10/11 with `as_png` missing, and
`vendor/rqrcode/v3.2.0/spec/rqrcode/export_png_spec.rb` is unported.

Neither Campfire nor Writebook calls `as_png`; both render QR codes with `as_svg`.

## Acceptance criteria

- chunky_png is vendored and ported (or a ratified npm-backed equivalent exists).
- `packages/rqrcode/lib/export/png.ts` ports `as_png` line for line and is included into `RQRCode::QRCode`.
- `export_png_spec.rb` is ported to `packages/rqrcode/test/export-png-spec.test.ts` (the `parity:test` convention name, as its sibling `export-svg-spec.test.ts`) with its spec names verbatim.
