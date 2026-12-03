---
title: "trails-tsc openapi: warn on params reads that land in no parameter or body"
status: claimed
updated: 2026-12-02
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: openapi
packages: ["trails-tsc"]
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: null
claim: "2026-12-02T23:56:47Z"
assignee: "auto-import-writes-a-default-import-for-a-default-exported-model"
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
