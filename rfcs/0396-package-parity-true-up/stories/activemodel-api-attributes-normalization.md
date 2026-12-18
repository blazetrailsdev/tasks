---
title: "activemodel: add 1 missing API members in attributes/normalization.rb"
status: ready
updated: 2026-12-18
rfc: "0396-package-parity-true-up"
cluster: activemodel-api
packages:
  - "activemodel"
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

`pnpm parity:api --package activemodel --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `attributes/normalization.rb → attributes/normalization.ts`
  - instance_variables_to_inspect → instanceVariablesToInspect

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package activemodel --missing` no longer lists any of them.
