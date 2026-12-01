---
title: "openapi-generic-controller-helper-renders"
status: done
updated: 2026-12-01
rfc: "0261-typed-json-openapi"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#10957
claim: "2026-12-01T13:13:27Z"
assignee: "openapi-generic-controller-helper-renders"
blocked-by: null
closed-reason: null
---

# trails-tsc openapi: follow renders through generic controller helper methods

## Context

trails#10953 added `instantiated` in `packages/trails-tsc/lib/plugins/openapi.ts`: a json body typed by a type parameter resolves to its call-site arguments only when the render sits in a generic arrow assigned to a `const` inside the action. `findRenders` never follows `this.helper(x)` into a generic controller method (`respond<T>(body: T) { this.render({ json: body }) }`), so such a body gets no schema and only the `cannot be named` warning. No Rails counterpart (TypeScript-only generator).

## Acceptance criteria

- [ ] An action calling a generic controller method that renders its `T` gets a response schema per call-site argument type.
- [ ] Fixture + snapshot in `openapi.test.ts`; no `cannot be named` warning for it.
