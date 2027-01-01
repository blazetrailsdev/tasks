---
title: "trails openapi: JSON:API request bodies"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: openapi
packages: ["trails-tsc", "active-model-serializers"]
deps: ["openapi-json-api-responses"]
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

A JSON:API action reads its body with
`jsonapiParse(params, { only: ["title", "author"], keys: { … } })`. The tool knows only `permit` and
raw body reads, so today the document would have no request body for it.

The body is `{ data: { type, id?, attributes, relationships } }`. `only` gives the names after
parsing, and `keys` and `keyTransform` give the name each has in the request.

## Acceptance criteria

- [ ] `only`, `except`, `polymorphic`, `keys` and `keyTransform`, when literal, each have a test.
- [ ] A name that is an association of the model the action creates or updates goes under `relationships`, the rest under `attributes`. A name whose place or type is not known accepts anything.
- [ ] Without `only`, the body accepts any attribute, and a warning says so.
- [ ] A body that matches the schema is parsed by `jsonapiParse` into exactly the names in `only`.
