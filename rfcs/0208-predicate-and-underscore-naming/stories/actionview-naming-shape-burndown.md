---
title: "Burn down actionview naming-shape debt and enroll it in the gate"
status: in-progress
updated: 2026-11-29
rfc: "0208-predicate-and-underscore-naming"
cluster: cross-package-burndown
packages: ["actionview"]
deps: ["naming-shape-merge-base-gate"]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#10918
claim: "2026-11-29T21:57:21Z"
assignee: "extra-surface-underscore-candidate-private-only"
blocked-by: null
closed-reason: null
---

## Context

The RFC audit's coarse count (2026-10-26) is 88 TS-public untagged `_` declarations in `packages/actionview/src`, before the Rails/ivar split. Cut the work from `pnpm parity:api:naming-shape --list actionview`. If the rows exceed one PR, ship a slice and file the rest.

## Acceptance criteria

- [ ] `--list actionview` debt dimensions reach 0, or the remainder is filed as new stories.
- [ ] `actionview` is added to `ENROLLED` in the gate.
