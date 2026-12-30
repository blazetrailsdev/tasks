---
title: "tse-view-diagnostics-map-to-tse-source"
status: done
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: ["trails-tsc"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#8296
claim: "2026-12-30T00:45:32Z"
assignee: "trails-tsc-flags-skip-time-zone-writes-made-outside-the-model-file"
blocked-by: null
closed-reason: null
---

## Context

Plain `tsc` over `.trails/views/**/*.tse.ts` reports diagnostics at the generated `.ts`
positions (`.trails/views/posts/_post.html.tse.ts(59,26)`), not the `.tse` source, although
`build-views` writes chained source maps. `trails-tsc` (activerecord-cli `tsc-wrapper`,
`ar-program.ts`) and `packages/trails-tsc/lib/remap.ts` remap virtualized `.tse` files; check
whether either maps diagnostics for the `.trails/views` stand-ins `trails-tsc-views build`
emits, and wire it (CLI or `trails-tsc-views check`) if not.

## Acceptance criteria

- One documented command type-checks an app and reports view errors as `app/views/...tse(line,col)`.
- Regression test through the real build pipeline asserts the `.tse` position; fails on baseline.
