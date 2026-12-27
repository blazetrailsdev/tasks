---
title: "Translated state and event names"
status: draft
updated: 2026-12-27
rfc: "0000-aasm-gem-port"
cluster: aasm-activerecord
packages: ["aasm"]
deps: ["aasm-activerecord-persistence"]
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`humanState`, `humanEventName` and `statesForSelect`, looked up under the model's `i18n_scope`.
Upstream uses `I18n` only if the app loaded it, so the port reads `TopLevel.I18n` and `i18n`
stays an optional peer dependency. Existing Rails locale files work unchanged.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/aasm/v6.0.0/lib/aasm/`:

- `localizer.rb` (53 lines)

`vendor/aasm/v6.0.0/spec/unit/`:

- `localizer_spec.rb` (86 lines, 12 tests)

`vendor/aasm/v6.0.0/spec/models/active_record/`:

- `localizer_test_model.rb` (36 lines)

## Acceptance criteria

- [ ] Both key styles upstream accepts are found: `aasm_state/opened`, and the older `aasm_state.opened`.
- [ ] Without `i18n`, a state's name is its default display name.
- [ ] Every test above is ported under its upstream name and passes.
