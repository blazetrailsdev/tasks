---
title: "redis: add 17 missing API members in pipeline.rb (part 8/8)"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-api
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 340
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`pnpm parity:api --package redis --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `pipeline.rb → pipeline.ts (part 8/8)`
  - xautoclaim → xautoclaim
  - xpending → xpending
  - xstream_ref_policy_token → xstreamRefPolicyToken
  - \_xread → \_xread
  - vadd → vadd
  - vcard → vcard
  - vdim → vdim
  - vemb → vemb
  - vlinks → vlinks
  - vsim → vsim
  - vrem → vrem
  - vismember → vismember
  - vrandmember → vrandmember
  - vrange → vrange
  - vinfo → vinfo
  - vsetattr → vsetattr
  - vgetattr → vgetattr

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package redis --missing` no longer lists any of them.
