---
title: "redis: add 19 missing API members in pipeline.rb (part 1/8)"
status: ready
updated: 2026-12-18
rfc: "0396-package-parity-true-up"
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
closed-reason: null
---

## Context

`pnpm parity:api --package redis --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `pipeline.rb → pipeline.ts (part 1/8)`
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
