---
title: "chunky-png-dimension-and-point"
status: in-progress
updated: 2026-12-08
rfc: "0277-enrollment-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11275
claim: "2026-12-08T18:38:08Z"
assignee: "chunky-png-dimension-and-point"
blocked-by: null
closed-reason: null
---

## Context

`vendor/chunky_png/v1.4.0/lib/chunky_png/dimension.rb` (`ChunkyPNG::Dimension`, `to_a` at :127, `alias to_ary to_a` :131) and `point.rb` (`ChunkyPNG::Point`, `to_a` at :115) are unported in `packages/chunky-png/lib`. With chunky-png enrolled in `enrollment.protocolDefinition` (trails PR for `protocol-libxml-chunky-png-tzinfo`), their `to_a` rows are scored as missing along with every other member of the two files.

## Acceptance criteria

- `dimension.ts` and `point.ts` port `ChunkyPNG::Dimension` / `ChunkyPNG::Point` (constructors, `ChunkyPNG.Dimension(...)` / `ChunkyPNG.Point(...)` factories, `to_a`, comparison, `include?` etc.) from the cited files.
- Their specs (`spec/chunky_png/dimension_spec.rb`, `point_spec.rb`) ported with verbatim names.
- `pnpm parity:api --package chunky-png` reports no missing rows for the two files.
