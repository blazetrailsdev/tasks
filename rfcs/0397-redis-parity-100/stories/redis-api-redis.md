---
title: "redis: add 19 missing API members in redis.rb (part 1/8)"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-api
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 380
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`pnpm parity:api --package redis --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `redis.rb → redis.ts (part 1/8)`
  - arset → arset
  - arget → arget
  - armset → armset
  - armget → armget
  - argetrange → argetrange
  - arlen → arlen
  - arcount → arcount
  - ardel → ardel
  - ardelrange → ardelrange
  - arinsert → arinsert
  - arseek → arseek
  - arnext → arnext
  - arlastitems → arlastitems
  - arring → arring
  - arscan → arscan
  - argrep → argrep
  - arop → arop
  - arinfo → arinfo
  - argrep_bound → argrepBound

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package redis --missing` no longer lists any of them.
