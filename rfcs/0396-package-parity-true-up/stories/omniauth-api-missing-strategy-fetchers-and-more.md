---
title: "omniauth: add 10 missing API members across 2 files"
status: done
updated: 2026-12-19
rfc: "0396-package-parity-true-up"
cluster: omniauth-api
packages:
  - "omniauth"
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11559
claim: "2026-12-19T02:35:58Z"
assignee: "omniauth-strategy"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package omniauth --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `strategy/fetchers.rb → strategy/fetchers.ts`
  - uid → uid
  - info → info
  - credentials → credentials
  - extra → extra
  - auth_hash → authHash
  - skip_info? → isSkipInfo
  - merge_stack → mergeStack
- `strategy/test_mode.rb → strategy/test-mode.ts`
  - mock_call! → mockCallBang
  - mock_request_call → mockRequestCall
  - mock_callback_call → mockCallbackCall

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package omniauth --missing` no longer lists any of them.
