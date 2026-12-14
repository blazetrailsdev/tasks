---
title: "rake: app frames of a failing task survive backtrace suppression"
status: draft
updated: 2026-12-07
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Ruby's `Thread::Backtrace::Location#to_s` renders `path:lineno:in 'label'`
(`vendor/ruby/v3.3.11/vm_backtrace.c`, `location_to_str`), so a Rails
`suppress_backtrace_pattern` anchored at the path works:
`RakeCommand#non_app_file_pattern` is `/\A(?!#{Regexp.quote Rails::Command.root.to_s})/`
(`vendor/rails/v8.0.5.2/railties/lib/rails/commands/rake/rake_command.rb:32-34`), and
`rake_test.rb`'s "task backtrace is silenced" (`railties/test/application/rake_test.rb:55-68`)
greps `/:\d+:in /` and partitions on `line.start_with?(app_path)`.

When this was filed, ruby-compat's `Location#toString` returned the raw V8 frame, so no line
started with a path and the faithful pattern suppressed every frame. That is fixed, but `packages/trailties/test/application/rake.test.ts` "task backtrace is
silenced" is still parked `BLOCKED:` this story.

## Converged so far

Checked against trails `5cb66df290` on 2026-12-14.

- `Location#toString` and `excBacktrace` render MRI's form, and `RakeCommand.nonAppFilePattern` is Rails' `^(?!root)` (trails#11219).
- What is left is the parked test. Run without its skip, "task backtrace is silenced" still fails: no line of the output starts with the app path (`appLines` is empty).

## Acceptance criteria

- [ ] The cause of the empty `appLines` is named in the PR: the app frames of a failing rake task are either missing from the printed backtrace or printed with a path that does not start with the app root.
- [ ] Those frames are printed, with `RakeCommand.nonAppFilePattern` still Rails' `^(?!root)`.
- [ ] The `BLOCKED:` skip on "task backtrace is silenced" (`packages/trailties/test/application/rake.test.ts:75`) is removed and the test passes with its body unchanged.

## Verification

`pnpm vitest run packages/trailties/test/application/rake.test.ts -t "task backtrace is silenced"`

## Notes

`thread-each-caller-location` depends on this story for the `Location#toString` half only, which has landed.
