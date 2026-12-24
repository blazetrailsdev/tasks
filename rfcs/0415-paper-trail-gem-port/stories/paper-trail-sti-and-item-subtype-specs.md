---
title: "paper-trail: STI and item_subtype specs"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-specs
packages: ["paper-trail"]
deps: ["paper-trail-dummy-models-rest", "paper-trail-update-item-subtype-generator"]
deps-rfc: []
est-loc: 520
priority: null
pr: trails#11779
claim: "2026-12-24T01:09:46Z"
assignee: "paper-trail-sti-and-item-subtype-specs"
blocked-by: null
---

## Context

`Animal` uses a custom inheritance column (`species`), `Pet` a polymorphic owner, and
`Family::CelebrityFamily` a namespaced STI class. `Pet` also runs the
`update_item_subtype` migration template.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `spec/models/animal_spec.rb` (136 lines, 12 examples)
- `spec/models/pet_spec.rb` (143 lines, 6 examples)
- `spec/models/family/celebrity_family_spec.rb` (129 lines, 7 examples)
- `spec/models/car_spec.rb`, `cat_spec.rb`, `vehicle_spec.rb`, `kitchen/banana_spec.rb` (8 examples)

## Acceptance criteria

- [ ] Every spec file above is ported under its upstream test names and passes on SQLite, PostgreSQL and MariaDB.
- [ ] Namespaced classes are stored under their Ruby names: `item_type` is `Family::Family`, `item_subtype` is `Family::CelebrityFamily`.
