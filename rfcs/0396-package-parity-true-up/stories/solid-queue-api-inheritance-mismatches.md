---
title: "solid-queue: add 1 missing API members in Inheritance mismatches"
status: in-progress
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: solid-queue-api
packages:
  - "solid-queue"
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11624
claim: "2026-12-20T14:31:46Z"
assignee: "connection-pool-fork-tracker-defined-under-guard"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package solid-queue --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `Inheritance mismatches`
  - active-job/queue-adapters/solid-queue-adapter.ts:SolidQueueAdapter: ruby<(none)> ts<AbstractAdapter>

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package solid-queue --missing` no longer lists any of them.
