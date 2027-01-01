---
title: "chunky-png-constant-residue-burndown"
status: closed
updated: 2027-01-01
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
closed-reason: "Already fixed by trails#11984 (b966c8ef88). The central constant-residue.json is gone, and packages/chunky-png/parity/ holds no constant-residue.json, so chunky-png has no excluded or kept row. Its classes, the 11 under ChunkyPNG::Chunk included, are rows of packages/chunky-png/lib/constants.generated.ts:16-47. Run at trails 00ffb1e3a4: pnpm parity:class-paths:check passes, and rbModName answers the full path for each of the 11 Chunk classes."
---

## Context

Every chunky-png class is listed in `packages/parity/lib/api-compare/constant-residue.json` (29 rows, including `chunk.ts::*`). They do not resolve because `ChunkyPNG::Chunk` is registered as a spread object (`packages/chunky-png/lib/chunky-png.ts`, `constSet(ChunkyPNG, "Chunk", { ...ChunkModule })`), and because canvas mixins are bound with `constSet`. trails#11581 added `Physical` and `InternationalText` (`vendor/chunky_png/v1.4.0/lib/chunky_png/chunk.rb`) alongside the existing ones.

## Acceptance criteria

- [ ] chunky-png's constants resolve through the seat the constant gate walks, and the chunky-png residue shrinks to 0.
