---
title: "Specs for translated state and event names"
status: in-progress
updated: 2026-12-29
rfc: "0461-aasm-gem-port"
cluster: aasm-activerecord
packages: ["aasm"]
deps: ["aasm-activerecord-persistence"]
deps-rfc: []
est-loc: 140
priority: null
pr: trails#12037
claim: "2026-12-29T21:44:42Z"
assignee: "aasm-localizer-specs"
blocked-by: null
closed-reason: null
---

## Context

`Localizer` is ported in `aasm-machine`. This tests it on an Active Record model, through
`humanState` and `humanEventName`, with upstream's locale files. Existing Rails locale files work
unchanged. `spec/en.yml`, which holds the event names, comes from `aasm-activerecord-persistence`.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/aasm/v6.0.0/spec/unit/`:

- `localizer_spec.rb` (86 lines, 12 tests)

`vendor/aasm/v6.0.0/spec/models/active_record/`:

- `localizer_test_model.rb` (36 lines)

`vendor/aasm/v6.0.0/spec/`:

- `localizer_test_model_new_style.yml` (10 lines)
- `localizer_test_model_deprecated_style.yml` (12 lines)

## Acceptance criteria

- [ ] Both key styles upstream accepts are found: `aasm_state/opened`, and the older `aasm_state.opened`.
- [ ] Every test above is ported under its upstream name and passes on SQLite, PostgreSQL and MariaDB.
