---
title: "flipper: port Adapter, Memory, Memoizable, Wrapper, Strict and export"
status: in-progress
updated: 2026-12-29
rfc: "0407-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-gates"]
deps-rfc: []
est-loc: 640
priority: null
pr: trails#12039
claim: "2026-12-29T21:15:31Z"
assignee: "flipper-memory-adapter"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 3 and 4: every adapter method is async, Memory's included, so all
adapters have one shape. `sync_version=` becomes `setSyncVersion`. `Strict` is
here because `Feature#add` calls `Strict.adding`. Two calls reach forward: the
default `Adapter#get_all` builds `Feature` objects (`flipper-feature`), and
`Adapter#import` uses the synchronizer (`flipper-sync-adapter`).

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/adapter.rb` (124 lines)
- `lib/flipper/adapters/memory.rb` (198 lines)
- `lib/flipper/adapters/memoizable.rb` (187 lines)
- `lib/flipper/adapters/wrapper.rb` (61 lines)
- `lib/flipper/adapters/strict.rb` (91 lines)
- `lib/flipper/export.rb` (28 lines)
- `lib/flipper/exporter.rb` (17 lines)
- `lib/flipper/exporters/json/export.rb` (38 lines)
- `lib/flipper/exporters/json/v1.rb` (29 lines)
- `spec/flipper/export_spec.rb` (20 lines, 3 examples)
- `spec/flipper/exporter_spec.rb` (16 lines, 3 examples)
- `spec/flipper/exporters/json/export_spec.rb` (60 lines, 6 examples)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] `Adapter` is an `include()`-able module with its `ClassMethods`;
      `default_config` keys keep Ruby's spelling (`percentage_of_actors`).
- [ ] `Strict.adding` and `Strict.sync_mode` are scoped to the async call
      chain: while one feature is being added, a concurrent check of an
      unknown feature still raises.
