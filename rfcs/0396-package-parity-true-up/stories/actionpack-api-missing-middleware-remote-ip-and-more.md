---
title: "actionpack: add 2 missing API members across 2 files"
status: in-progress
updated: 2026-12-18
rfc: "0396-package-parity-true-up"
cluster: actionpack-api
packages:
  - "actionpack"
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11563
claim: "2026-12-18T21:40:20Z"
assignee: "actionpack-api-callbacks"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package actiondispatch --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `middleware/remote_ip.rb → middleware/remote-ip.ts`
  - forwarded_priority → forwardedPriority
- `Inheritance mismatches`
  - middleware/session/mem-cache-store.ts:MemCacheStore: ruby<Dalli> ts<CacheStore → AbstractSecureStore → PersistedSecure>

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package actiondispatch --missing` no longer lists any of them.
