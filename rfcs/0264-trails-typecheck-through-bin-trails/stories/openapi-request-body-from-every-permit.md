---
title: "trails-tsc openapi: the request body covers every permit an action reaches"
status: in-progress
updated: 2026-12-03
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: openapi
packages: ["trails-tsc"]
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#11030
claim: "2026-12-02T23:56:47Z"
assignee: "auto-import-writes-a-default-import-for-a-default-exported-model"
blocked-by: null
closed-reason: null
---

## Context

`findPermit` (`packages/trails-tsc/lib/plugins/openapi.ts`) stops at the first `.permit(...)` it reaches (`found` is
set once). An action whose params helper branches
(`if (admin) permit(a, b, c) else permit(a)`), or that calls two helpers, gets
the first shape only, so the document under-reports what the endpoint accepts.

## Acceptance criteria

- Every `permit` reachable from the action is collected. Shapes from exclusive
  branches become a `oneOf` (or a union alias); shapes from sequential calls
  merge.
- `permit!`-style unrestricted permits emit an untyped object and a warning.
- A fixture test covers the branching helper and the two-helper case.
