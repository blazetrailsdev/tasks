---
title: "flipper: port the Sync adapter and synchronizers"
status: in-progress
updated: 2026-12-30
rfc: "0407-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-guard-adapters"]
deps-rfc: []
est-loc: 520
priority: null
pr: trails#12092
claim: "2026-12-30T21:07:27Z"
assignee: "flipper-chain"
blocked-by: null
closed-reason: null
---

## Context

`Adapter#import` goes through `Synchronizer`, so this also completes import
and export.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/adapters/sync.rb` (99 lines)
- `lib/flipper/adapters/sync/interval_synchronizer.rb` (49 lines)
- `lib/flipper/adapters/sync/synchronizer.rb` (96 lines)
- `spec/flipper/adapters/sync/interval_synchronizer_spec.rb` (33 lines, 2 examples)
- `spec/flipper/adapters/sync_spec.rb` (223 lines, 66 examples)
- `spec/flipper/exporters/json/v1_spec.rb` (48 lines, 3 examples)

`feature_synchronizer.rb` and `Feature#enable_expression_from_sync`
(`lib/flipper/feature.rb:481`) are not part of this story: trails PR 12062 ports
them, because `feature_spec.rb` calls the hook. `FeatureSynchronizer` is at
`packages/flipper/lib/adapters/sync/feature-synchronizer.ts`, and
`Flipper.Adapters.Sync` in `packages/flipper/lib/flipper.ts` is a plain object
that holds it. Here `Sync` becomes the class, with `FeatureSynchronizer`,
`IntervalSynchronizer` and `Synchronizer` as its statics.

## Acceptance criteria

- [ ] `Synchronizer` runs the existing `FeatureSynchronizer`, and `Flipper.Adapters.Sync` is the class.
- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] `Flipper.import` and `Flipper.export` round-trip a feature set.
- [ ] `Adapter#import`'s default (`packages/flipper/lib/adapter.ts`, `lib/flipper/adapter.rb`) works, so both shared suites pass on an adapter with no `import` of its own, and the paragraph in `packages/flipper/README.md` ("Testing an adapter") that says two examples fail is deleted.
