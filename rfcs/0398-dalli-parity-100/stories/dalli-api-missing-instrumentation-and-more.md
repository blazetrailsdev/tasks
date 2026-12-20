---
title: "dalli: add 14 missing API members across 3 files"
status: in-progress
updated: 2026-12-20
rfc: "0398-dalli-parity-100"
cluster: dalli-api
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 280
priority: null
pr: trails#11606
claim: "2026-12-20T01:40:15Z"
assignee: "dalli-api-missing-cache-result-and-more"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package dalli --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `instrumentation.rb → instrumentation.ts`
  - tracer → tracer
  - tracer= → setTracer
  - enabled? → isEnabled
  - disable! → disableBang
  - trace → trace
  - trace_with_result → traceWithResult
- `key_grouping.rb → key-grouping.ts`
  - groups_for_keys → groupsForKeys
  - raise_for_unrouted! → raiseForUnroutedBang
  - check_unrouted! → checkUnroutedBang
- `options.rb → options.ts`
  - pipeline_response_setup → pipelineResponseSetup
  - pipeline_next_responses → pipelineNextResponses
  - pipeline_abort → pipelineAbort
  - lock! → lockBang
  - unlock! → unlockBang

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package dalli --missing` no longer lists any of them.
