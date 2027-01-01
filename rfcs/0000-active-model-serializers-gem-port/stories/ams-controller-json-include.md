---
title: "render json: with include"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: controllers
packages: ["active-model-serializers"]
deps: ["ams-controller-rendering"]
deps-rfc: []
est-loc: 230
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`include:` on the `json` adapter, and the `default_includes` setting. By default one level of
associations is written.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/test/action_controller/json/`:

- `include_test.rb` (210 lines, 7 tests)

## Acceptance criteria

- [ ] `defaultIncludes = "**"` follows a nested chain, as upstream.
- [ ] Every test above is ported under its upstream name and passes, less any this story leaves for a later one.
