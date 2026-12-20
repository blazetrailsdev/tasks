---
title: "responders: add 4 missing API members in flash_responder.rb"
status: in-progress
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: responders-api
packages:
  - "responders"
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11635
claim: "2026-12-20T19:56:12Z"
assignee: "parity-ruby-extractor-c-ext-superclass"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package responders --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `flash_responder.rb → flash-responder.ts`
  - flash_keys → flashKeys
  - flash_keys= → setFlashKeys
  - namespace_lookup → namespaceLookup
  - namespace_lookup= → setNamespaceLookup

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package responders --missing` no longer lists any of them.
