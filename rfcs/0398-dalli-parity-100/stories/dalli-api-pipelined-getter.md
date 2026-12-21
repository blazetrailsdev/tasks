---
title: "dalli: add 15 missing API members in pipelined_getter.rb"
status: closed
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-api
packages:
  - "dalli"
deps:
  - port-dalli-protocol-layer-and-drop-memjs
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Superseded by the RFC 0398 rewrite (2026-12-21): dalli stays a memjs wrapper, the wire layer is excluded from parity, and the gap is re-cut into feature stories measured on trails db4d4aa45b."
---

## Context

`pnpm parity:api --package dalli --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `pipelined_getter.rb → pipelined-getter.ts`
  - initialize → constructor
  - process → process
  - process_with_metadata → processWithMetadata
  - yield_partial_results → yieldPartialResults
  - setup_requests → setupRequests
  - make_getkq_request → makeGetkqRequest
  - finish_query_for_server → finishQueryForServer
  - abort_unfinished → abortUnfinished
  - fetch_responses → fetchResponses
  - time_out → timeOut
  - process_server → processServer
  - servers_with_response → serversWithResponse
  - groups_for_keys → groupsForKeys
  - raise_for_unrouted! → raiseForUnroutedBang
  - check_unrouted! → checkUnroutedBang

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package dalli --missing` no longer lists any of them.
