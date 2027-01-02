---
title: "openapi-tuples-use-prefix-items"
status: draft
updated: 2027-01-02
rfc: "0356-trails-tsc"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The OpenAPI plugin writes `openapi: "3.1.0"` (`packages/trails-tsc/lib/plugins/openapi.ts`, `openapiDocument`), whose schemas are JSON Schema 2020-12. ts-json-schema-generator emits a tuple in the draft-07 form, and the plugin passes it through: a rendered `[Link, number]` gives `{"type":"array","items":[...],"minItems":2,"maxItems":2}`, and `[Time, ...Link[]]` adds `additionalItems`. In 2020-12 `items` must be one schema; the positional form is `prefixItems`, and the rest element is `items`. `formatKeys` in the same file already accepts both spellings. Seen in the `/shapes/pair` and `/shapes/rest` routes of `packages/trails-tsc/test/plugins/openapi.test.ts`.

## Acceptance criteria

- A rendered tuple is documented with `prefixItems`, and its rest element with `items`; no `additionalItems` or array-valued `items` is left in the document.
- `hoist` and `formatKeys` still reach the element schemas.
- `openapi.test.ts` asserts both forms for `/shapes/pair` and `/shapes/rest`.
