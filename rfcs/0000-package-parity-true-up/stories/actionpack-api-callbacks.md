---
title: "actionpack: add 1 missing API members in callbacks.rb"
status: draft
updated: 2026-12-18
rfc: "0000-package-parity-true-up"
cluster: actionpack-api
packages:
  - "actionpack"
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

`pnpm parity:api --package abstractcontroller --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `callbacks.rb → callbacks.ts`
  - internal_methods → internalMethods

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package abstractcontroller --missing` no longer lists any of them.
