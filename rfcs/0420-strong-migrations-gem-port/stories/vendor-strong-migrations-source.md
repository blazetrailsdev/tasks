---
title: "Vendor strong_migrations 3.0.0"
status: draft
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-setup
packages: ["strong-migrations"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

strong_migrations is not vendored. RFC § Design 1 has the entry. Precedent for a gem with
a generators directory: the `devise-security` entry in trails `vendor/sources.ts`.

## Acceptance criteria

- [ ] `vendor/sources.ts` has `strong-migrations` at `ref: "v3.0.0"` with the paths in RFC § Design 1, comparison off until `strong-migrations-package-setup`.
- [ ] `pnpm vendor:fetch` fills `vendor/strong-migrations/v3.0.0/`, and `sources.lock.json` records commit `6556c578a895a585af27d0d5ed29acfda201c25f`.
