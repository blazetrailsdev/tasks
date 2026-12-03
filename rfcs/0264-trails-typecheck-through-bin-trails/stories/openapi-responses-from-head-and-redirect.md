---
title: "trails-tsc openapi: head and redirectTo statuses become responses"
status: in-progress
updated: 2026-12-03
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: openapi
packages: ["trails-tsc"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11032
claim: "2026-12-03T04:26:44Z"
assignee: "barrel-migration-tail"
blocked-by: null
closed-reason: null
---

## Context

`findRenders` (`packages/trails-tsc/lib/plugins/openapi.ts`) collects `render({ json, status })` only. `this.head("no_content")`,
`this.head(201)` and `redirectTo(…, { status })` add no response, so a
`destroy` that answers 204 is documented as `default`.

## Acceptance criteria

- `head(status)` emits that status with no content; `redirectTo` emits its
  status (302 by default) with a `Location` header.
- Literal, conditional and literal-union statuses are resolved as for
  `render` (`statusCodes`).
- A fixture with a `destroy` and a `create` that redirects is covered.
