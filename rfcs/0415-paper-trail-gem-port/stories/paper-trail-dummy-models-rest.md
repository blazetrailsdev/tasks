---
title: "paper-trail: dummy app models, part 2 (the rest, and the version classes)"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-specs
packages: ["paper-trail"]
deps: ["paper-trail-dummy-models-core"]
deps-rfc: []
est-loc: 620
priority: null
pr: trails#11779
claim: "2026-12-24T01:09:03Z"
assignee: "paper-trail-dummy-models-rest"
blocked-by: null
---

## Context

About 50 small models and 10 version classes, most under ten lines. Imports and
`constSet` seats are about half of the size.

`Elephant` calls `PaperTrail.request.disable_model` when its file loads, which changes the
store of whatever thread loads it. `AfterDestroyModifier` exists only where
`belongs_to_required_by_default` is off.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `spec/dummy_app/app/models/**`, except the files in `paper-trail-dummy-models-core`
- `spec/dummy_app/app/versions/**`

## Acceptance criteria

- [ ] Every remaining model and version class is ported with the same options, associations and callbacks.
- [ ] The part 1 test that checks tables covers these too. PostgreSQL-only models are loaded only there.
- [ ] Loading `Elephant` in one test does not disable it in the next.
