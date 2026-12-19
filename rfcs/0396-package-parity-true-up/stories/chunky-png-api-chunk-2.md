---
title: "chunky-png: add 11 missing API members in chunk.rb (part 2/2)"
status: in-progress
updated: 2026-12-19
rfc: "0396-package-parity-true-up"
cluster: chunky-png-api
packages:
  - "chunky-png"
deps: []
deps-rfc: []
est-loc: 220
priority: null
pr: trails#11581
claim: "2026-12-19T20:45:04Z"
assignee: "chunky-png-api-canvas-resampling"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package chunky-png --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `chunk.rb → chunk.ts (part 2/2)`
  - dpiy → dpiy
  - text → text
  - text= → setText
  - language_tag → languageTag
  - language_tag= → setLanguageTag
  - translated_keyword → translatedKeyword
  - translated_keyword= → setTranslatedKeyword
  - compressed → compressed
  - compressed= → setCompressed
  - read_bytes → readBytes
  - verify_crc! → verifyCrcBang

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package chunky-png --missing` no longer lists any of them.
