---
title: "listen: add 1 missing API members in queue_optimizer.rb"
status: in-progress
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: listen-api
packages:
  - "listen"
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11602
claim: "2026-12-19T23:55:45Z"
assignee: "autorun-nested-describe-resolves-registered-spec-type"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package listen --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `queue_optimizer.rb → queue-optimizer.ts`
  - debug → debug

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package listen --missing` no longer lists any of them.
