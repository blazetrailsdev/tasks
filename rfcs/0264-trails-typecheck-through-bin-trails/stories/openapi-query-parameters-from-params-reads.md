---
title: "trails-tsc openapi: params reads in GET actions become query parameters"
status: in-progress
updated: 2026-12-03
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: openapi
packages: ["trails-tsc"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11030
claim: "2026-12-02T23:56:47Z"
assignee: "auto-import-writes-a-default-import-for-a-default-exported-model"
blocked-by: null
closed-reason: null
---

## Context

`openapiDocument` (`packages/trails-tsc/lib/plugins/openapi.ts`, trails `c766e1fd3f`) emits only path parameters
(`pathParameters`, built from the route string). Reads such as
`this.params.get("q")`, `this.params.fetch("page", 1)` or
`this.params.get("sort")` in a GET action produce no `in: query` parameter, so
index, filter, sort and paginate endpoints are undocumented, and the
`--client` output cannot type their query strings. `this.params.get` is the most
common params read in `examples/*/app` (57 hits; `fetch` has 9).

Rails merges query, path and body params into one `params`
(`ActionDispatch::Http::Parameters#parameters`), so the key's location comes
from the route verb: on GET/HEAD/DELETE a non-path key is a query parameter.

## Acceptance criteria

- On a GET, HEAD or DELETE route, every string-literal key the action (and the
  `this.*` helpers it calls) reads through `params.get`, `fetch`, `has` or
  `require` that is not a path parameter becomes an `in: query` parameter.
- `fetch(key, default)` and `get` are `required: false`; `require` is
  `required: true`. The schema type comes from a default's type or a
  conversion at the read site (`Number(...)`, `parseInt`), else `string`.
- A non-literal key emits a warning naming the action.
- A fixture test covers a filter/sort/paginate index action.
