---
title: "openapi-query-param-not-body"
status: in-progress
updated: 2026-12-29
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12027
claim: "2026-12-29T14:45:40Z"
assignee: "editor-plugin-reports-a-promise-as-a-view-condition"
blocked-by: null
closed-reason: null
---

# The OpenAPI generator documents a POST action's query param as a JSON body field

## Context

`packages/trails-tsc/lib/plugins/openapi.ts:355-388`: when a POST action reads a
literal `this.params.get("name")`, the generator adds `name` to `scalars` and
emits `requestBody: application/json { name: string }`. That replaces the
`raw` branch (`:389-395`, `application/octet-stream` binary), even when the
action forwards `this.request.rawPost` and `name` only ever arrives in the
query string.

Found in trailmap#276. `FleetController#control` (`app/controllers/fleet-controller.ts`)
reads `?name=` for `agent/setup`. Through `this.params.get("name")`,
`tmp/openapi.json`'s `POST /fleet/control/{path}` lost its octet-stream body and
gained a bogus JSON `name` field. The workaround was
`this.request.queryParameters.name`, which the generator does not see.

Rails' `params` merges query and body, so a param read alone doesn't say
where it comes from. Expected: a param that can't be shown to come from the
body is documented as a query parameter (`in: query`), and does not displace a
raw body the action also reads.

## Acceptance criteria

- An action that reads `this.params.get("x")` and `this.request.rawPost` gets
  `x` as an `in: query` parameter and keeps its raw `requestBody`.
- A trails-tsc test with that action shape.
- trailmap can go back to `this.params.get("name")` with `tmp/openapi.json`
  unchanged.
