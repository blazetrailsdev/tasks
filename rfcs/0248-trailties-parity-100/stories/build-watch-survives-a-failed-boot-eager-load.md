---
title: "build-watch-survives-a-failed-boot-eager-load"
status: done
updated: 2026-12-24
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11786
claim: "2026-12-24T03:01:56Z"
assignee: "build-watch-survives-a-failed-boot-eager-load"
blocked-by: null
closed-reason: null
---

## Context

`bin/trails build --watch` exits when the application fails to eager load at boot. Reproduced on a
generated `--mountable --api` plugin whose `app/models/bukkits/admin/thing.ts` throws at load:
each `watchViews` (`packages/trailties/lib/commands/build.ts`, `perform`) reports the error, then
`buildAutoload({ cwd: appRoot })` runs the initializers a second time, because the application never
became initialized, and `set_autoload_paths` (`packages/trailties/lib/engine.ts:476`) raises
`TypeError: Cannot assign to read only property 'length' of object '[object Array]'`:
`setup_main_autoloader` (`packages/trailties/lib/application/finisher.ts`) froze
`Dependencies.autoloadPaths` on the first run. In Rails the same `unshift` and `freeze` are at
`vendor/rails/v8.1.4.1/railties/lib/rails/engine.rb` (`set_autoload_paths`) and
`vendor/rails/v8.1.4.1/railties/lib/rails/application/finisher.rb` (`setup_main_autoloader`), and a
boot runs them once.

## Acceptance criteria

- `trails build --watch` started on an application whose model raises at load reports the error and
  keeps watching, and type-checks once the file is repaired.
- A test covers that sequence and fails without the fix.
