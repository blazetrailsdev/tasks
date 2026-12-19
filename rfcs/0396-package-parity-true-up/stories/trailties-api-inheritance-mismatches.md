---
title: "trailties: add 2 missing API members in Inheritance mismatches"
status: done
updated: 2026-12-19
rfc: "0396-package-parity-true-up"
cluster: trailties-api
packages:
  - "trailties"
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11564
claim: "2026-12-19T20:06:19Z"
assignee: "trailties-test-application-uploads-and-bin-setup"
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
