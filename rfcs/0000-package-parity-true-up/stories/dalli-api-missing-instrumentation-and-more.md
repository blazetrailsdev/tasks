---
title: "dalli: add 14 missing API members across 3 files"
status: draft
updated: 2026-12-18
rfc: "0000-package-parity-true-up"
cluster: dalli-api
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 280
priority: null
pr: null
claim: null
assignee: null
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
