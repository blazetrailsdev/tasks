---
title: "trails-tsc openapi: path parameters take the column type of the lookup they feed"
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

`pathParameters` (`packages/trails-tsc/lib/plugins/openapi.ts`) types every path parameter `{ type: "string" }`. When an
action passes it to a model lookup (`Post.find(this.params.get("id"))`,
`findBy({ slug: … })`), the column type is known in a virtualized program.

## Acceptance criteria

- A path parameter that flows into `find` takes the primary key's schema type;
  one that flows into `findBy({ col })` takes `col`'s type. Others stay
  `string`.
- A fixture with an integer `id` and a string `slug` is covered.
