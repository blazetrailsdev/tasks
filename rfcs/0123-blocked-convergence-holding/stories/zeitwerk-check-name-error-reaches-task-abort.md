---
title: "zeitwerk-check-name-error-reaches-task-abort"
status: blocked
updated: 2026-11-02
rfc: "0123-blocked-convergence-holding"
cluster: null
packages:
  - "trailties"
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#9636
claim: "2026-11-02T18:21:42Z"
assignee: "zeitwerk-check-name-error-reaches-task-abort"
blocked-by: "Live: owner ruling needed. Main already has defer_boot_eager_load (tasks/zeitwerk.ts, finisher.ts:113, trails#9614), receipted CONVERGEABLE against this story. Rule whether it may be PERMANENT or must converge. trails#9636 released this story; the story's pr field is stale."
closed-reason: null
---

## Context

`vendor/rails/v8.0.2/railties/lib/rails/tasks/zeitwerk.rake` rescues `Zeitwerk::NameError` around `Rails::ZeitwerkChecker.check`, because Rails boots with `config.eager_load = config.rake_eager_load` (`rails/application.rb:560-567`) and loads nothing in `:environment`. trails' `setup_main_autoloader` (`packages/trailties/src/application/finisher.ts`) always calls `autoloader.eagerLoad()`, so a misnamed file raises inside the `environment` prerequisite: exit 1 and the full path, shown by rake as `aborted!`, never reaching `abort` in `packages/trailties/src/tasks/zeitwerk.ts`.

## Acceptance criteria

- With a misnamed file, `trails zeitwerk:check` prints only the root-relative `Zeitwerk::NameError` message and exits 1.
- Other tasks that depend on `environment` still see loaded constants.

## Re-checked 2026-12-14

Ruled on 2026-12-09 (RFC 0286, open question 2, option (a)) and recorded in trails' `packages/trailties/CLAUDE.md`: `config.deferBootEagerLoad` is the one sanctioned exception.

What is left is to change the `CONVERGEABLE` receipts that cite this story, in `packages/trailties/lib/application/configuration.ts` and `packages/trailties/lib/tasks/zeitwerk.ts`, to `PERMANENT`. Do not close this story before they change: `stale-story-references` would turn trails' main red.
