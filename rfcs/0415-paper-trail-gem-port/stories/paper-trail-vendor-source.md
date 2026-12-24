---
title: "Vendor paper_trail v17.0.1 as a vendor source"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-setup
packages: ["paper-trail"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11779
claim: "2026-12-24T01:09:56Z"
assignee: "paper-trail-vendor-source"
blocked-by: null
---

## Context

paper_trail is not vendored. RFC § Design 1 has the entry. Precedent for a gem with
an RSpec suite: the `rack-attack` entry in trails `vendor/sources.ts`
(`testPath: "spec"`).

## Acceptance criteria

- [ ] `vendor/sources.ts` has `paper-trail` at `ref: "v17.0.1"` with the paths in RFC § Design 1, comparison off until `paper-trail-package-setup`.
- [ ] `pnpm vendor:fetch` fills `vendor/paper-trail/v17.0.1/`, and `sources.lock.json` records commit `eda55aff66fe78d217a5ba07c40135da4ab33d4c`.
- [ ] No `request_store` entry is added.
