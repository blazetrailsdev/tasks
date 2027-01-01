---
title: "trails openapi: JSON:API documents"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: openapi
packages: ["trails-tsc", "trailties", "active-model-serializers"]
deps: ["openapi-serializer-shapes"]
deps-rfc: []
est-loc: 800
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Writes the document of the `json_api` adapter: `data` with `id`, `type`, `attributes`, `relationships`,
`links` and `meta`, then `included`, `links`, `meta` and `jsonapi`.

- `id` is always a string and is not in `attributes`. `type` is a constant, from `type` in the
  serializer or the model's name. Keys are dashed by default, and so are attribute names.
- `attributes` and `relationships` are left out when empty, so they are required only when a
  member always shows.
- `included` lists the resources that `include` reaches, told apart by `type`. When `include` comes
  from the request, any reachable resource may be there. `included` is never required.
- A paginated collection has the five pagination links. `prev` and `next` may be `null`.
- `ErrorSerializer` and `ErrorsSerializer` give the `errors` document.
- `render({ jsonapi: post })` is not read today: `findRenders` looks only for `json`
  (`openapi.ts:1718`). It answers `application/vnd.api+json`.
- `OpenapiDriftCheck` looks up only `application/json`
  (`packages/trailties/lib/rack/openapi-drift-check.ts`), so it skips that media type. Fix it here.

## Acceptance criteria

- [ ] A test for each point above, for one record and for a collection.
- [ ] Each fixture's real response matches its schema, checked as in `openapi-serializer-shapes`, in both media types.
- [ ] Links and meta whose value cannot be typed accept anything, and the rest keeps its types.
