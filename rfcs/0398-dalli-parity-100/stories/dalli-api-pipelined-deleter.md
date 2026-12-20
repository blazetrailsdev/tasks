---
title: "dalli: add 8 missing API members in pipelined_deleter.rb"
status: blocked
updated: 2026-12-20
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
blocked-by: "Waits on port-dalli-protocol-layer-and-drop-memjs (operator decision): needs Dalli::Protocol::Meta (pipelined_delete/pipelined_set/finish_*), KeyGrouping, Ring#lock, Meta::ResponseProcessor and the raw-socket ConnectionManager, none of which exist over memjs on origin/main (packages/dalli/lib/protocol/connection-manager.ts wraps memjs.Server)."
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
