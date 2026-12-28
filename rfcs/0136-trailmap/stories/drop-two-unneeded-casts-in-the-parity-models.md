---
title: "Drop two unneeded casts in PackageMeta.latest and projectionIsStale"
status: draft
updated: 2026-12-28
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Two casts added in trailmap#305 are not needed: the typecheck is clean without them.

- `app/models/package-meta.ts`, `PackageMeta.latest`: `as Relation<PackageMeta>`.
- `app/models/parity-refresh.ts`, `projectionIsStale`: `as Map<string, unknown>` on the grouped `maximum("day")`.

## Acceptance criteria

- [ ] Both casts are gone and `pnpm build --noEmit` is clean.
