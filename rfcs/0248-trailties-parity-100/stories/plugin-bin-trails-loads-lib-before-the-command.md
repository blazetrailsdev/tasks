---
title: "Generated plugin bin/trails loads lib/<name>.ts before the command runs"
status: in-progress
updated: 2026-12-24
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11814
claim: "2026-12-24T15:44:34Z"
assignee: "global-skip-groups-score-or-receipt-trailties-definitions"
blocked-by: null
closed-reason: null
---

## Context

The generated plugin's `bin/trails` imports the plugin's own entry before the command runs: `packages/trailties/lib/generators/trails/plugin/templates/bin/trails.tt:22`, `await import(resolveTsThenJs(File.expandPath("../lib/<%= this.namespacedName() %>.ts", __dir__)))`. Rails' template has no such line: `vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/plugin/templates/bin/rails.tt` goes from `<%= rails_require_statement %>` straight to `require "rails/engine/commands"`. In Rails the engine is loaded by the command, through `require_application!` and `ENGINE_PATH` (ported at `packages/trailties/lib/command/actions.ts:21-24`), and `lib/bukkits.rb` by the dummy application's `config/application.rb`.

The extra import came with trails#11598, whose story `generated-module-wrap-is-not-erasable-syntax` records a load-order problem: `bin/trails` enters through `lib/bukkits/engine.ts` and the dummy app through `lib/bukkits.ts`, and one of the two orders can hit a TDZ. The import probably fixes that order; this was not confirmed.

One effect is that an error in `lib/<name>.ts` is raised before any command starts. trails#11786 made `trails build --watch` survive a failed boot (`packages/trailties/lib/commands/build.ts`), but in a plugin it cannot catch this error, so the process exits instead of waiting for a change. Read from the code, not reproduced.

## Acceptance criteria

- The generated `bin/trails` has no import between the trails require statement and `@blazetrails/trailties/engine/commands`, as in `bin/rails.tt`.
- A generated `--mountable` plugin still runs `bin/trails g controller`, `db:migrate` and `test`; any load-order problem is fixed where the engine and its module load each other, not in `bin/trails`.
- In a plugin, `bin/trails build --watch` started while `lib/<name>.ts` raises reports the error and builds once the file is fixed. A test covers it and fails without the change.
