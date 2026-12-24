---
title: "paper-trail: the remaining model specs"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-specs
packages: ["paper-trail"]
deps: ["paper-trail-dummy-models-rest"]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11779
claim: "2026-12-24T01:09:44Z"
assignee: "paper-trail-small-model-specs"
blocked-by: null
---

## Context

Fifteen short files, each one odd case: fractional timestamps (`Skipper`), an enum
(`PostWithStatus`), a table with its own `version` column (`LegacyWidget`), a default
scope with a join (`JoinedVersion`), a string primary key (`CustomPrimaryKeyRecord`).

If the PR goes over the ceiling, split by file and file the rest.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `spec/models/{skipper,post_with_status,legacy_widget,gadget,song,joined_version,post,foo_widget,management,plant,custom_primary_key_record,wotsit,thing,gizmo,order}_spec.rb` (about 425 lines of code, 50 examples)

## Acceptance criteria

- [ ] Every spec file above is ported under its upstream test names and passes on SQLite, PostgreSQL and MariaDB.
