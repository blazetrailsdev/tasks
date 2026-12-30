---
title: "flipper: port the ActiveRecord adapter"
status: in-progress
updated: 2026-12-30
rfc: "0407-flipper-gem-port"
cluster: flipper-adapters
packages: ["flipper"]
deps: ["flipper-shared-adapter-tests"]
deps-rfc: []
est-loc: 380
priority: null
pr: trails#12069
claim: "2026-12-30T14:45:32Z"
assignee: "flipper-active-record-adapter"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 2 and 7. Importing `@blazetrails/flipper/adapters/active-record`
makes it the default adapter, as requiring the file does in Ruby.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/adapters/active_record.rb` (390 lines)
- `lib/flipper/adapters/active_record/feature.rb` (20 lines)
- `lib/flipper/adapters/active_record/gate.rb` (19 lines)
- `lib/flipper/adapters/active_record/model.rb` (9 lines)
- `lib/flipper/model/active_record.rb` (23 lines)
- `lib/flipper-active_record.rb` (1 lines)
- `spec/flipper/model/active_record_spec.rb` (72 lines, 4 examples)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] `table_prefix` builds model classes that carry the default models'
      validators.
- [ ] Writes go through `connected_to(role: :writing)` when the model's
      connection class is one.
- [ ] `get_all` is one query (the outer join), checked with
      `assertQueriesCount`.
