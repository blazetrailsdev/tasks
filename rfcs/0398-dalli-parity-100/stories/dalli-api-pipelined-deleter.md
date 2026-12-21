---
title: "dalli: add 8 missing API members in pipelined_deleter.rb"
status: closed
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-api
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 160
priority: null
pr: null
claim: "2026-12-20T11:50:51Z"
assignee: "dalli-api-pipelined-deleter"
blocked-by: null
closed-reason: "Superseded by the RFC 0398 rewrite (2026-12-21): dalli stays a memjs wrapper, the wire layer is excluded from parity, and the gap is re-cut into feature stories measured on trails db4d4aa45b."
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
