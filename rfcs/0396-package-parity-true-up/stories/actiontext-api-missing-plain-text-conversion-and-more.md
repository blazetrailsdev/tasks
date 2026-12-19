---
title: "actiontext: add 4 missing API members across 2 files"
status: in-progress
updated: 2026-12-18
rfc: "0396-package-parity-true-up"
cluster: actiontext-api
packages:
  - "actiontext"
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11566
claim: "2026-12-18T23:42:53Z"
assignee: "actiontext-api-missing-plain-text-conversion-and-more"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package actiontext --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `plain_text_conversion.rb → plain-text-conversion.ts`
  - initialize → constructor
  - reduce → reduce
  - traverse_bottom_up → traverseBottomUp
- `Inheritance mismatches`
  - plain-text-conversion.ts:BottomUpReducer: ruby<(none)> ts<class missing>

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package actiontext --missing` no longer lists any of them.
