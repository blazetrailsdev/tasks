---
title: "connection-pool: add 3 missing API members across 2 files"
status: in-progress
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: connection-pool-api
packages:
  - "connection-pool"
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11602
claim: "2026-12-19T23:55:45Z"
assignee: "autorun-nested-describe-resolves-registered-spec-type"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package connection-pool --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `fork.rb → fork.ts`
  - after_fork → afterFork
  - \_fork → \_fork
- `Inheritance mismatches`
  - wrapper.ts:Wrapper: ruby<BasicObject> ts<(none)>

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package connection-pool --missing` no longer lists any of them.
