---
title: "A Temporal value rendered at the root keeps its OpenAPI schema"
status: draft
updated: 2027-01-02
rfc: "0356-trails-tsc"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`render({ json: post.publishedAt })`, with `publishedAt: Temporal.Instant | null`, is documented as "json body is untyped (string)". Before trails#12208 and trails#12206 met it gave `type: ["string","null"]`, which is right. Found in the review of trails#12208 (finding 2 of its tenth review).

`TEMPORAL_LIB` in `packages/trails-tsc/lib/plugins/openapi.ts` declares `Temporal.Instant` and the other Temporal types as `string`, so `unencoded` takes the value for a String that is sent verbatim. At runtime it is not a String, and Rails encodes it: `json = json.to_json(json_options) unless json.kind_of?(String)` (`vendor/rails/v8.1.4.1/actionpack/lib/action_controller/metal/renderers.rb`, `add :json`). Nested values are right. `openapi-temporal-values-are-documented-as-strings` is about Temporal values in general.

## Acceptance criteria

- A Temporal value rendered at the root, nullable or not, is documented as a string and gives no warning.
- A `string` rendered at the root still adds no schema.
- `openapi-record.test.ts` covers the root case.
