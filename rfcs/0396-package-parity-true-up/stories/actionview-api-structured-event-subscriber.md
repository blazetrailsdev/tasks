---
title: "actionview: add 2 missing API members in structured_event_subscriber.rb"
status: in-progress
updated: 2026-12-19
rfc: "0396-package-parity-true-up"
cluster: actionview-api
packages:
  - "actionview"
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11569
claim: "2026-12-19T02:07:45Z"
assignee: "actionview-api-structured-event-subscriber"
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
