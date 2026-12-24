---
title: "paper-trail: dummy app models, part 1 (Widget, Article, Animal and Bicycle families)"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-core
packages: ["paper-trail"]
deps: ["paper-trail-record-trail", "paper-trail-vitest-helpers"]
deps-rfc: []
est-loc: 340
priority: null
pr: trails#11779
claim: "2026-12-24T01:09:01Z"
assignee: "paper-trail-dummy-models-core"
blocked-by: null
---

## Context

The models the Widget, controller, cleaner and version-limit specs load, and what those
models refer to. The other 50 or so are in `paper-trail-dummy-models-rest`.

A model that names a custom version class must import it (RFC § Design 2). Models are
seated with `constSet`, as `packages/devise-security/test/dummy/app/models/widget.ts`
does.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `spec/dummy_app/app/models/`: `application_record`, `widget`, `wotsit`, `fluxor`, `whatchamajigger`, `article`, `animal`, `cat`, `dog`, `pet`, `person`, `authorship`, `book`, `editor`, `editorship`, `car`, `vehicle`, `thing`, `bicycle`, `limited_bicycle`, `unlimited_bicycle`, `user`
- `spec/dummy_app/app/models/concerns/prefix_versions_inspect_with_count.rb`

## Acceptance criteria

- [ ] Each model above is ported with the same options, associations and callbacks.
- [ ] A test loads all of them and checks that each has a table on the current database.
- [ ] A test creates, updates and destroys a `Widget` and checks the three versions.
