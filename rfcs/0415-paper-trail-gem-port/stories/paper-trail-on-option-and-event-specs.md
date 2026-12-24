---
title: "paper-trail: on: option and event class specs"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-specs
packages: ["paper-trail"]
deps: ["paper-trail-dummy-models-rest"]
deps-rfc: []
est-loc: 440
priority: null
pr: trails#11779
claim: "2026-12-24T01:09:18Z"
assignee: "paper-trail-on-option-and-event-specs"
blocked-by: null
---

## Context

The `On::*` models each record only some events.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `spec/models/on/{create,update,destroy,touch,empty_array}_spec.rb` (15 examples)
- `spec/models/not_on_update_spec.rb` (2 examples)
- `spec/paper_trail/events/{base,update,destroy}_spec.rb` (156 lines, 11 examples)

## Acceptance criteria

- [ ] Every spec file above is ported under its upstream test names and passes on SQLite, PostgreSQL and MariaDB.
