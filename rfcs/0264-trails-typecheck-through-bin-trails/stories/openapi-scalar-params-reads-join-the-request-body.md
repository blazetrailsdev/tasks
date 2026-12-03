---
title: "trails-tsc openapi: scalar params reads on POST/PUT/PATCH join the request body"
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

`findPermit` (`packages/trails-tsc/lib/plugins/openapi.ts`) is the only source of a request body. A POST, PUT or PATCH
action that reads a scalar with `this.params.require("token")` or
`this.params.fetch("email")`, without `permit`, gets no `requestBody`.

## Acceptance criteria

- On a POST, PUT or PATCH route, literal-keyed `get`/`fetch`/`require` reads
  that are not path parameters become properties of the request body schema,
  merged with any `permit` shape, `require`d keys listed in `required`.
- A fixture with a scalar-only action and one mixing `permit` with a scalar
  read is covered.
