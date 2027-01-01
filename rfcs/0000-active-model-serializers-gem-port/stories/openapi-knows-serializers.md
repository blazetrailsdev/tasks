---
title: "trails openapi does not describe the model when a serializer renders it"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: tools
packages: ["trails-tsc", "active-model-serializers"]
deps: ["ams-controller-rendering"]
deps-rfc: []
est-loc: 220
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`trails openapi` reads the type of `render({ json: post })` and writes the model's columns as the
response (RFC 0261). With this package installed the response is what `PostSerializer` writes, so the
document, and the typed client made from it, would be wrong with no warning.

A serializer's shape is not in its type, because `attributes("id", "title")` runs in a static
block. Deriving it is left out of this RFC. This story only stops the wrong answer, using the
output for an untyped body (`packages/trails-tsc/lib/plugins/openapi.ts:419`).

## Acceptance criteria

- [ ] When the app includes this package and a serializer exists for the rendered model, by name or by the `serializer` and `eachSerializer` options, the response is written as untyped and a warning names the serializer.
- [ ] `adapter: false`, and a model with no serializer, still give the model's shape.
- [ ] An app without the package gets the same document as before.
