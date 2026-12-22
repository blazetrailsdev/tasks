---
title: "flipper: port the Sync adapter and synchronizers"
status: draft
updated: 2026-12-22
rfc: "0000-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-shared-adapter-tests"]
deps-rfc: []
est-loc: 520
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Adapter#import` goes through `Synchronizer`, so this also completes import
and export.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/adapters/sync.rb` (99 lines)
- `lib/flipper/adapters/sync/feature_synchronizer.rb` (133 lines)
- `lib/flipper/adapters/sync/interval_synchronizer.rb` (49 lines)
- `lib/flipper/adapters/sync/synchronizer.rb` (96 lines)
- `spec/flipper/adapters/sync/interval_synchronizer_spec.rb` (33 lines, 2 examples)
- `spec/flipper/adapters/sync_spec.rb` (223 lines, 66 examples)
- `spec/flipper/exporters/json/v1_spec.rb` (48 lines, 3 examples)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] `Flipper.import` and `Flipper.export` round-trip a feature set.
