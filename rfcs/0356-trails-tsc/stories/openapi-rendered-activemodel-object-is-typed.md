---
title: "openapi-rendered-activemodel-object-is-typed"
status: in-progress
updated: 2027-01-02
rfc: "0356-trails-tsc"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12208
claim: "2027-01-02T03:31:16Z"
assignee: "openapi-rendered-activemodel-object-is-typed"
blocked-by: null
closed-reason: null
---

## Context

`bin/trails openapi` in `examples/chat` (the Campfire port, RFC 0262) warns:

    UnfurlLinksController#create: json body type cannot be named (Metadata)

`app/controllers/unfurl-links-controller.ts` does `await this.render({ json: opengraph })`, where `opengraph`
is a `Metadata` (`app/models/opengraph/metadata.ts`): an `ActiveModel::Model` with a merged `interface
Metadata` declaration, not an Active Record model. The warning comes from the pending-schema loop in
`packages/trails-tsc/lib/plugins/openapi.ts` (`json body type cannot be named`), which finds no generated
schema for the alias.

In Rails, `render json: object` calls `to_json`, so the body is the object's `as_json`. The OpenAPI body for a
rendered model should be the type of what its `asJson` returns, as it already is for an Active Record record.

## Acceptance criteria

- The `UnfurlLinksController#create` 200 response gets a schema, or the plugin's warning names the specific
  reason a plain ActiveModel object's `asJson` type cannot be expressed.
- A rendered non-AR ActiveModel object is typed by its `asJson` type, with a test, if that is the fix.
