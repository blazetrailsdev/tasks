---
title: "trails-tsc openapi: head and redirectTo statuses become responses"
status: draft
updated: 2026-12-02
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: openapi
packages: ["trails-tsc"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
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
