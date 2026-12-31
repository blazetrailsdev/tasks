---
title: "flipper: port the setup generator"
status: in-progress
updated: 2026-12-31
rfc: "0407-flipper-gem-port"
cluster: flipper-app
packages: ["flipper"]
deps: ["flipper-active-record-generator", "flipper-engine"]
deps-rfc: []
est-loc: 180
priority: null
pr: trails#12107
claim: "2026-12-31T02:59:53Z"
assignee: "flipper-api-params-and-action"
blocked-by: null
closed-reason: null
---

## Context

`flipper:setup` writes the initializer. Because trails picks the storage
adapter by import (RFC § Design 2), the initializer imports
`@blazetrails/flipper/adapters/active-record` when Active Record is in the
app.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/generators/flipper/setup_generator.rb` (86 lines)
- `lib/generators/flipper/templates/initializer.rb` (52 lines)
- `test_rails/generators/flipper/setup_generator_test.rb` (97 lines)
- `test_rails/system/test_help_test.rb` (56 lines)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] A new trails app that runs `flipper:setup` and migrates has working
      flags stored in its database.
- [ ] The system test in `test_help_test.rb` runs on trails' system-test
      driver.
