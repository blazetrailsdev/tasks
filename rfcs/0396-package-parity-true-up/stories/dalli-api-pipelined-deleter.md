---
title: "dalli: add 8 missing API members in pipelined_deleter.rb"
status: ready
updated: 2026-12-18
rfc: "0396-package-parity-true-up"
cluster: dalli-api
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 160
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package dalli --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `pipelined_deleter.rb → pipelined-deleter.ts`
  - initialize → constructor
  - process → process
  - setup_requests → setupRequests
  - make_delete_requests → makeDeleteRequests
  - finish_requests → finishRequests
  - groups_for_keys → groupsForKeys
  - raise_for_unrouted! → raiseForUnroutedBang
  - check_unrouted! → checkUnroutedBang

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package dalli --missing` no longer lists any of them.
