---
title: "caller-frames-are-mri-location-strings"
status: in-progress
updated: 2026-12-07
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11219
claim: "2026-12-07T15:06:24Z"
assignee: "caller-frames-are-mri-location-strings"
blocked-by: null
closed-reason: null
---

## Context

`Thread::Backtrace::Location#to_s` (`vendor/ruby/v3.3.11/vm_backtrace.c:405`, `location_to_str`)
answers `path:lineno:in 'label'`. ruby-compat's `Location#toString`
(`packages/ruby-compat/lib/backtrace-location.ts`) answers the raw V8 frame,
`at file:///…/lib/tasks/my-task.rake.ts:3:5`, and `rbFCaller` hands that to
callers.

Rake's `TaskManager#find_location` records it in `Task#locations`
(`packages/rake/lib/task-manager.ts`), and railties'
`RakeCommand.printing_commands` filters with `non_app_file_pattern`,
`/\A(?!#{Regexp.quote Rails::Command.root.to_s})/`
(`vendor/rails/v8.0.5.2/railties/lib/rails/commands/rake/rake_command.rb:11-17,32-34`).
No V8 frame starts with the app root, so every application task is listed in
`trails --help`. `vendor/rails/v8.0.5.2/railties/test/command/help_integration_test.rb:52`
"excludes application Rake tasks from command list via --help" fails on that.

`rbFCaller` / `excBacktrace` have 13 package consumers (thor's
`Command.FILE_REGEXP` reads V8 frames), so the format change needs its own PR.

## Acceptance criteria

- [ ] `Location#toString` (or the frame string `caller` answers) is MRI's `path:lineno:in 'label'`, with every consumer converged.
- [ ] `help_integration_test.rb:52` is ported in `packages/trailties/test/command/help-integration.test.ts` and passes.
