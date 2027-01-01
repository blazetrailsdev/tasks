---
title: "Reflection blocks: links, meta and includeData"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: core
packages: ["active-model-serializers"]
deps: ["ams-associations"]
deps-rfc: []
est-loc: 360
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The remaining tests of association blocks. They read `reflection.options` and call
`instance_variable_get`, so each needs the port's own way to see the same state.

The tests set links as plain values and blocks and read them from `reflection.options`. None renders
a JSON:API document, so this does not wait for that adapter.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/test/serializers/`:

- `reflection_test.rb` (334 lines, 15 tests)

## Acceptance criteria

- [ ] A block can set a link, meta and `includeData` in any order, and still return the association's value.
- [ ] Every test above is ported under its upstream name and passes, less any this story leaves for a later one.
