---
title: "trails-tsc openapi: warn on params reads that land in no parameter or body"
status: in-progress
updated: 2026-12-03
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: openapi
packages: ["trails-tsc"]
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: trails#11032
claim: "2026-12-03T04:26:44Z"
assignee: "barrel-migration-tail"
blocked-by: null
closed-reason: null
---

## Context

The generator's warnings are how gaps were found so far (13 on trailmap led to
trails#10971). Params reads it cannot place are silent today.

## Acceptance criteria

- `packages/trails-tsc/lib/plugins/openapi.ts` warns `<Controller#action>: params read not documented (<key>)` for each
  params access whose key does not end up in a parameter or request body.
- trailmap's warning count after this lands is recorded in the PR body as the
  baseline for the other params stories.
