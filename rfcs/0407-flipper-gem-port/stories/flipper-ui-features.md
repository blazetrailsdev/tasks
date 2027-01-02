---
title: "flipper: port the UI features pages"
status: in-progress
updated: 2027-01-02
rfc: "0407-flipper-gem-port"
cluster: flipper-ui
packages: ["flipper"]
deps:
  - flipper-ui-core
  - flipper-sync-adapter
  - flipper-ui-views-compile-with-erubi-escape
deps-rfc: []
est-loc: 650
priority: null
pr: trails#12227
claim: "2027-01-02T18:51:35Z"
assignee: "flipper-api-features"
blocked-by: null
closed-reason: null
---

## Context

Views become `.tse`. A view may await, but the decorated features are loaded
before it renders, as upstream's actions do.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/ui/actions/add_feature.rb` (23 lines)
- `lib/flipper/ui/actions/export.rb` (19 lines)
- `lib/flipper/ui/actions/features.rb` (63 lines)
- `lib/flipper/ui/actions/home.rb` (16 lines)
- `lib/flipper/ui/actions/import.rb` (38 lines)
- `lib/flipper/ui/actions/settings.rb` (18 lines)
- `lib/flipper/ui/views/add_feature.erb` (21 lines)
- `lib/flipper/ui/views/feature_creation_disabled.erb` (3 lines)
- `lib/flipper/ui/views/features.erb` (59 lines)
- `lib/flipper/ui/views/layout.erb` (96 lines)
- `lib/flipper/ui/views/read_only.erb` (11 lines)
- `lib/flipper/ui/views/settings.erb` (58 lines)
- `spec/flipper/ui/actions/add_feature_spec.rb` (57 lines, 6 examples)
- `spec/flipper/ui/actions/export_spec.rb` (51 lines, 3 examples)
- `spec/flipper/ui/actions/home_spec.rb` (14 lines, 1 example)
- `spec/flipper/ui/actions/import_spec.rb` (110 lines, 7 examples)
- `spec/flipper/ui/actions/settings_spec.rb` (43 lines, 6 examples)
- `spec/fixtures/flipper_pstore_1679087600.json` (46 lines)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] User-supplied feature names, descriptions and the banner are escaped or
      sanitized exactly where upstream does it.
- [ ] `packages/flipper/lib/ui/middleware.ts` adds `AddFeature`, `Features`, `Export`,
      `Import`, `Settings` and `Home` to its action collection in the order
      `lib/flipper/ui/middleware.rb:29-46` adds them. The first match wins, so the whole
      order is `AddFeature`, `ActorsGate`, `GroupsGate`, `BooleanGate`,
      `PercentageOfTimeGate`, `PercentageOfActorsGate`, `Feature`, `Features`, `Export`,
      `Import`, `CloudMigrate`, `Settings`, `File`, `Home`. `flipper-ui-core` adds `File` only.
