---
title: "dalli: add 16 missing API members across 2 files"
status: in-progress
updated: 2026-12-20
rfc: "0398-dalli-parity-100"
cluster: dalli-api
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 320
priority: null
pr: trails#11606
claim: "2026-12-20T01:40:15Z"
assignee: "dalli-api-missing-cache-result-and-more"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package dalli --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `cache_result.rb → cache-result.ts`
  - value → value
  - cas → cas
  - hit_before → hitBefore
  - last_access → lastAccess
  - ttl_remaining → ttlRemaining
  - initialize → constructor
  - miss? → isMiss
  - hit? → isHit
  - stale? → isStale
  - won_recache? → isWonRecache
  - lost_recache? → isLostRecache
- `deadline.rb → deadline.ts`
  - expires_at → expiresAt
  - initialize → constructor
  - remaining → remaining
  - clamp → clamp
  - now → now

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package dalli --missing` no longer lists any of them.
