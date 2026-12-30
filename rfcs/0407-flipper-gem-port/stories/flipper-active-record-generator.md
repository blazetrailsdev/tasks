---
title: "flipper: port the migration generators"
status: in-progress
updated: 2026-12-30
rfc: "0407-flipper-gem-port"
cluster: flipper-app
packages: ["flipper"]
deps: ["flipper-active-record-adapter"]
deps-rfc: []
est-loc: 410
priority: null
pr: trails#12076
claim: "2026-12-30T17:18:35Z"
assignee: "flipper-active-record-generator"
blocked-by: null
closed-reason: null
---

## Context

`flipper:active_record` and `flipper:update`, with `--table-prefix`. Templates
are `.tt`, following solid-queue's build step.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/generators/flipper/active_record_generator.rb` (38 lines)
- `lib/generators/flipper/table_prefix.rb` (47 lines)
- `lib/generators/flipper/update_generator.rb` (38 lines)
- `lib/generators/flipper/templates/migration.erb` (28 lines)
- `lib/generators/flipper/templates/update/migrations/01_create_flipper_tables.rb.erb` (28 lines)
- `lib/generators/flipper/templates/update/migrations/02_change_flipper_gates_value_to_text.rb.erb` (23 lines)
- `test_rails/generators/flipper/active_record_generator_test.rb` (95 lines)
- `test_rails/generators/flipper/update_generator_test.rb` (177 lines)
- `test_rails/helper.rb` (38 lines)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] The generated migration runs on SQLite, PostgreSQL and MySQL.
