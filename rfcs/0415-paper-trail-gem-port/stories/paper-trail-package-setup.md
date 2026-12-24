---
title: "Create @blazetrails/paper-trail, registered and parity-enrolled"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-setup
packages: ["paper-trail"]
deps: ["paper-trail-vendor-source"]
deps-rfc: []
est-loc: 280
priority: null
pr: trails#11779
claim: "2026-12-24T01:09:22Z"
assignee: "paper-trail-package-setup"
blocked-by: null
---

## Context

RFC § Design 1 and § Non-goals. Precedent: `packages/devise-security` (its
`package.json`, `parity.config.ts` and SQL-lane entry).

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `lib/paper_trail/version_number.rb` (26 lines)
- `lib/paper_trail/errors.rb` (33 lines)
- `spec/paper_trail/version_number_spec.rb` (1 example)

## Acceptance criteria

- [ ] `packages/paper-trail` exists and is published, with `actionpack`, `trailties` and `vitest` as optional peers.
- [ ] The two files are ported with the same class names and messages, and the spec passes.
- [ ] The package is in `SUITES` (`scripts/ci/sql-lanes.mjs`), `vitest.config.ts` and `ci.yml`; `pnpm guards` is green.
- [ ] `parity:api` and `parity:test` report the package. `frameworks/cucumber.rb` is a `PERMANENT` `unportedFiles` row.
- [ ] `packages/paper-trail/CLAUDE.md` records the `request_store` ruling (operator, 2026-12-23) and the two receipts in RFC § Design 3.
- [ ] A test imports the root entry with none of the optional peers installed.
