---
title: "flipper: port Cloud migrate and push, with their CLI and UI hooks"
status: ready
updated: 2026-12-23
rfc: "0407-flipper-gem-port"
cluster: flipper-cloud
packages: ["flipper"]
deps: ["flipper-cloud-entry", "flipper-cli-specs", "flipper-ui-features"]
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Adds the `cloud` command to the CLI and the `CloudMigrate` action to the UI
middleware.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/cloud/migrate.rb` (73 lines)
- `lib/flipper/ui/actions/cloud_migrate.rb` (27 lines)
- `spec/flipper/cloud/migrate_spec.rb` (174 lines, 13 examples)
- `spec/flipper/ui/actions/cloud_migrate_spec.rb` (52 lines, 2 examples)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] The `cloud` examples of `cli_spec.rb` ported and passing.
- [ ] The token prompt does not echo.
- [ ] `packages/flipper/lib/ui/middleware.ts` adds `CloudMigrate` between `Import` and
      `Settings`, as `lib/flipper/ui/middleware.rb:29-46` does.
