---
title: "Parse JSON:API request bodies"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: json-api
packages: ["active-model-serializers"]
deps: ["ams-json-api-documents"]
deps-rfc: []
est-loc: 290
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`jsonapi_parse(params, only: [...])` turns a JSON:API body into a hash for `Post.new`:
`author_id`, `comment_ids`, and a `_type` for a polymorphic association.

- **The body is a client's.** A `__proto__` key must be kept as data or dropped by `only`, and never
  set a prototype. Use `hashAset`, and `Object.hasOwn` for reads.
- It calls `permit!` on the parameters, so the result bypasses strong parameters. `only:` is the
  allow-list. The README says so.
- `parse` yields an invalid document and then returns `{}`; `parse!` raises `InvalidDocument`. An
  invalid relationship yields but does not return.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/lib/active_model_serializers/`:

- `deserialization.rb` (11 lines)

`vendor/active_model_serializers/v0.10.16/lib/active_model_serializers/adapter/json_api/`:

- `deserialization.rb` (96 lines)

`vendor/active_model_serializers/v0.10.16/test/adapter/json_api/`:

- `parse_test.rb` (128 lines, 8 tests)

## Acceptance criteria

- [ ] `jsonapiParse` and `jsonapiParseBang` are synchronous.
- [ ] Trails-only: a body with `__proto__` and `constructor` among its attributes and relationships changes no prototype.
- [ ] Every test above is ported under its upstream name and passes, less any this story leaves for a later one.
