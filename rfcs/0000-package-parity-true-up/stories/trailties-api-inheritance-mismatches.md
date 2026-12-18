---
title: "trailties: add 2 missing API members in Inheritance mismatches"
status: ready
updated: 2026-12-18
rfc: "0000-package-parity-true-up"
cluster: trailties-api
packages:
  - "trailties"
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

`pnpm parity:api --package trailties --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `Inheritance mismatches`
  - rack/logger.ts:Logger: ruby<LogSubscriber> ts<(none)>
  - trailties/global-id.ts:GlobalID: ruby<(none)> ts<class missing>

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package trailties --missing` no longer lists any of them.
