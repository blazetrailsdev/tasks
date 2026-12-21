---
title: "Update image-processing's vips option table for wasm-vips 0.0.20"
status: in-progress
updated: 2026-12-21
rfc: "0284-npm-dependency-upgrades"
cluster: runtime-libs
packages: ["image-processing", "activestorage"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11683
claim: "2026-12-21T19:29:23Z"
assignee: "image-processing-vips-option-table-on-wasm-vips-0-0-20"
blocked-by: null
closed-reason: null
---

## Context

`packages/image-processing/lib/vips.ts:81` holds the port's table of optional
inputs per libvips loader and saver (`pngload: \`unlimited ${LOAD_OPTIONS}\``), and
`packages/image-processing/test/vips.trails.test.ts:10-27`checks the table against
the installed`wasm-vips/lib/vips.d.ts`.

wasm-vips 0.0.20 declares two more optional inputs on `pngload`, `page` and `n`, so
with it installed "keeps every optional input wasm-vips declares for each filename
loader and saver" fails: `selectValidOptions("pngload", …)` drops both. The
2026-12-08 dependency sweep left `packages/image-processing/package.json:46,49`
(dev and peer, both exact) at `0.0.19`.

## Acceptance criteria

- [ ] `wasm-vips` is `0.0.20` in the dev and peer entries, and the option table is
      updated from its `vips.d.ts` (at least `pngload`'s `page` and `n`; diff every
      loader and saver, not only the one the test reported first).
- [ ] `packages/image-processing/test` and activestorage's vips-backed tests pass.
- [ ] `pnpm papers --write` is run.
