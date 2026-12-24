---
title: "paper-trail: Person, Translation, CallbackModifier and Boolit specs"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-specs
packages: ["paper-trail"]
deps: ["paper-trail-dummy-models-rest"]
deps-rfc: []
est-loc: 460
priority: null
pr: trails#11779
claim: "2026-12-24T01:09:27Z"
assignee: "paper-trail-person-and-translation-specs"
blocked-by: null
---

## Context

`Person` stores a time zone through a custom column serializer. `Translation` uses `if`
and `unless`. The `CallbackModifier` models pass `on: []` and register each callback
themselves, and one records a destroy that is really a soft delete.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `spec/models/person_spec.rb` (179 lines, 15 examples)
- `spec/models/translation_spec.rb` (96 lines, 11 examples)
- `spec/models/callback_modifier_spec.rb` (96 lines, 12 examples)
- `spec/models/boolit_spec.rb` (44 lines, 5 examples)

## Acceptance criteria

- [ ] Every spec file above is ported under its upstream test names and passes on SQLite, PostgreSQL and MariaDB.
