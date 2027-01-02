---
title: "flipper: port the feature, features, actors, import and clear actions"
status: in-progress
updated: 2027-01-02
rfc: "0407-flipper-gem-port"
cluster: flipper-api
packages: ["flipper"]
deps: ["flipper-api-params-and-action", "flipper-sync-adapter"]
deps-rfc: []
est-loc: 470
priority: null
pr: trails#12227
claim: "2027-01-02T18:51:35Z"
assignee: "flipper-api-features"
blocked-by: null
closed-reason: null
---

## Context

The read side of the API, plus import. The two largest spec files are
`flipper-api-features-specs`.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/api/v1/actions/actors.rb` (46 lines)
- `lib/flipper/api/v1/actions/clear_feature.rb` (22 lines)
- `lib/flipper/api/v1/actions/features.rb` (121 lines)
- `lib/flipper/api/v1/actions/import.rb` (49 lines)
- `lib/flipper/api/v1/decorators/actor.rb` (37 lines)
- `spec/flipper/api/v1/actions/clear_feature_spec.rb` (45 lines, 2 examples)
- `spec/flipper/api/v1/actions/import_spec.rb` (135 lines, 11 examples)

trails#12204 ports `v1/actions/feature.rb`, `v1/decorators/feature.rb`,
`v1/decorators/gate.rb` and `decorators/feature_spec.rb`, but leaves the
`Feature` action out of `packages/flipper/lib/api/middleware.ts`. Its `.*` route
also matches the gate and clear URLs, so `DELETE /features/x/boolean` would
remove a feature named `x/boolean`. Upstream registers the gate actions and
`ClearFeature` ahead of it (`lib/flipper/api/middleware.rb:18-28`).

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] Actions are registered in the order of `middleware.rb:18-28`, and no gate
      URL is answered by `Feature` while the gate actions (`flipper-api-gates`)
      are not ported.
