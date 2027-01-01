---
title: "Root meta and key transforms for the json adapter"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: core
packages: ["active-model-serializers"]
deps: ["ams-associations"]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`meta`, `meta_key` and `key_transform` on the `json` adapter. The code is in earlier stories; this
is its tests.

`key_transform` accepts any public method name of `CaseTransform` through `send`, so an unknown
name raises `NoMethodError`. Upstream tests that.

The `json_api` cases of `meta_test.rb` go to `ams-json-api-documents` (RFC § 9).

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/test/serializers/`:

- `meta_test.rb` (191 lines, 10 tests)

`vendor/active_model_serializers/v0.10.16/test/adapter/json/`:

- `transform_test.rb` (81 lines, 8 tests)

## Acceptance criteria

- [ ] `keyTransform` accepts `camelLower` and `camel_lower`.
- [ ] Every test above is ported under its upstream name and passes, less any this story leaves for a later one.
