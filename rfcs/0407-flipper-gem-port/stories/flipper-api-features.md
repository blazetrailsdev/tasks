---
title: "flipper: port the feature, features, actors, import and clear actions"
status: draft
updated: 2026-12-22
rfc: "0407-flipper-gem-port"
cluster: flipper-api
packages: ["flipper"]
deps: ["flipper-api-params-and-action", "flipper-sync-adapter"]
deps-rfc: []
est-loc: 470
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The read side of the API, plus import. The two largest spec files are
`flipper-api-features-specs`.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/api/v1/actions/actors.rb` (46 lines)
- `lib/flipper/api/v1/actions/clear_feature.rb` (22 lines)
- `lib/flipper/api/v1/actions/feature.rb` (28 lines)
- `lib/flipper/api/v1/actions/features.rb` (121 lines)
- `lib/flipper/api/v1/actions/import.rb` (49 lines)
- `lib/flipper/api/v1/decorators/actor.rb` (37 lines)
- `lib/flipper/api/v1/decorators/feature.rb` (32 lines)
- `lib/flipper/api/v1/decorators/gate.rb` (33 lines)
- `spec/flipper/api/v1/actions/clear_feature_spec.rb` (45 lines, 2 examples)
- `spec/flipper/api/v1/actions/import_spec.rb` (135 lines, 11 examples)
- `spec/flipper/api/v1/decorators/feature_spec.rb` (27 lines, 3 examples)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
