---
title: "actionview: add 2 missing API members in structured_event_subscriber.rb"
status: draft
updated: 2026-12-18
rfc: "0000-package-parity-true-up"
cluster: actionview-api
packages:
  - "actionview"
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package actionview --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `structured_event_subscriber.rb → structured-event-subscriber.ts`
  - from_rails_root → fromTrailsRoot [declaration-only]
  - rails_root → trailsRoot [declaration-only]

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package actionview --missing` no longer lists any of them.
