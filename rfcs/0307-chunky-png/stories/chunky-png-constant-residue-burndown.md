---
title: "chunky-png-constant-residue-burndown"
status: draft
updated: 2026-12-19
rfc: "0307-chunky-png"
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

Every chunky-png class is listed in `packages/parity/lib/api-compare/constant-residue.json` (29 rows, including `chunk.ts::*`). They do not resolve because `ChunkyPNG::Chunk` is registered as a spread object (`packages/chunky-png/lib/chunky-png.ts`, `constSet(ChunkyPNG, "Chunk", { ...ChunkModule })`), and because canvas mixins are bound with `constSet`. trails#11581 added `Physical` and `InternationalText` (`vendor/chunky_png/v1.4.0/lib/chunky_png/chunk.rb`) alongside the existing ones.

## Acceptance criteria

- [ ] chunky-png's constants resolve through the seat the constant gate walks, and the chunky-png residue shrinks to 0.
