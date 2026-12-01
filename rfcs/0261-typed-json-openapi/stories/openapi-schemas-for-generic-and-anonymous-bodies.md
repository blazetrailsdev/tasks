---
title: "trails-tsc openapi: schemas for generic T and anonymous-class bodies"
status: in-progress
updated: 2026-12-01
rfc: "0261-typed-json-openapi"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#10953
claim: "2026-12-01T00:24:56Z"
assignee: "openapi-check-covers-generated-client"
blocked-by: null
closed-reason: null
---

## Context

trails#10949 places each body alias in a virtualized copy of the declaring file (`generateSchemas` / `source` in `packages/trails-tsc/lib/plugins/openapi.ts`). The alias is top-level, so a body typed by a type parameter `T` in scope at the render, or by an anonymous class instance, still has no schema and only gets a `json body type cannot be named` warning.

## Acceptance criteria

- [ ] A fixture action rendering a body of a generic method's `T`, instantiated at the call, and one rendering an anonymous class instance, both get a response schema.
- [ ] `openapi.test.ts`'s warning list has no `cannot be named` entry for them.
