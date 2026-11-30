---
title: "Burn down trailties naming-shape debt and enroll it in the gate"
status: done
updated: 2026-11-30
rfc: "0208-predicate-and-underscore-naming"
cluster: cross-package-burndown
packages: ["trailties"]
deps: ["naming-shape-merge-base-gate"]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#10940
claim: "2026-11-30T13:58:35Z"
assignee: "api-docs-in-rails-info"
blocked-by: null
closed-reason: null
---

## Context

The RFC audit's coarse count (2026-10-26) is 19 TS-public untagged `_` declarations in `packages/trailties/src`, before the Rails/ivar split. Cut the work from `pnpm parity:api:naming-shape --list trailties`. If the rows exceed one PR, ship a slice and file the rest.

## Acceptance criteria

- [ ] `--list trailties` debt dimensions reach 0, or the remainder is filed as new stories.
- [ ] `trailties` is added to `ENROLLED` in the gate.
