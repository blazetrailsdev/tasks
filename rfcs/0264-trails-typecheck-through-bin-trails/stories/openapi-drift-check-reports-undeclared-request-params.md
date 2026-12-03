---
title: "trailties: the OpenAPI drift check reports request params the document does not declare"
status: in-progress
updated: 2026-12-03
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: openapi
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11030
claim: "2026-12-02T23:56:47Z"
assignee: "auto-import-writes-a-default-import-for-a-default-exported-model"
blocked-by: null
closed-reason: null
---

## Context

`OpenapiDriftCheck` (`packages/trailties/lib/rack/openapi-drift-check.ts`) compares
responses against the document. It does not look at requests, so a query or
body parameter the generator missed is never reported, though trailmap's
suite exercises it.

## Acceptance criteria

- With the drift check on, a request carrying a query or body key that the
  operation does not declare logs (or raises, under `"raise"`)
  `OpenAPI drift: <route> request <in> <key>`.
- Path parameters and framework keys (`controller`, `action`, `format`,
  `authenticity_token`, `_method`) are ignored.
- A test covers an undeclared query key and an undeclared body key.
