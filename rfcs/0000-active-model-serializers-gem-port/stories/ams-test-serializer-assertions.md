---
title: "assertSerializer in controller tests"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: controllers
packages: ["active-model-serializers"]
deps: ["ams-controller-rendering"]
deps-rfc: []
est-loc: 190
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`assert_serializer "PostSerializer"` checks which serializer the last request used, by listening to
the render event. The package's index must not import it, since it is for tests only.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/lib/active_model_serializers/`:

- `test.rb` (7 lines)

`vendor/active_model_serializers/v0.10.16/lib/active_model_serializers/test/`:

- `serializer.rb` (84 lines)

`vendor/active_model_serializers/v0.10.16/test/active_model_serializers/test/`:

- `serializer_test.rb` (51 lines, 7 tests)

## Acceptance criteria

- [ ] It accepts a class, a name, a regular expression and `null`, and raises `ArgumentError` with the upstream message for anything else.
- [ ] Two tests running at the same time do not see each other's renders.
- [ ] Every test above is ported under its upstream name and passes, less any this story leaves for a later one.
