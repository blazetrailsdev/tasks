---
title: "trailties-isolation-app-pnpm-install-breaks-prepare"
status: in-progress
updated: 2026-12-06
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11191
claim: "2026-12-06T17:24:48Z"
assignee: "generated-plugin-bin-test-runs-in-harness"
blocked-by: null
closed-reason: null
---

## Context

Porting `vendor/rails/v8.0.5.2/railties/test/application/bin_setup_test.rb:12` "bin setup"
runs the generated `bin/setup --skip-server` inside an `Isolation` app
(`packages/trailties/test/support/isolation/abstract-unit.ts:150`, copied from
`tmp/templates/app_template`). Its first step, `pnpm install`, re-links the app's
`node_modules` (`Packages: +273`) and the app's `prepare` script then fails:

    . prepare$ trails-tsc-views build --views app/views
    . prepare: trails-tsc-views: Cannot redefine property: Symbol(Symbol.hasInstance)

The same `trails-tsc-views build` passes in `tmp/templates/app_template` before
the install, so the re-linked tree loads a package twice (a second copy
redefining a `Symbol.hasInstance` hook). Rails' `bin/setup` survives because
`bundle check` succeeds (`railties/lib/rails/generators/rails/app/templates/bin/setup.tt:15`).

Also: the generated `bin/setup` (`packages/trailties/lib/generators/trails/app/templates/bin/setup.tt`)
deletes `log/` and `tmp/` where Rails runs `bin/rails log:clear tmp:clear`, and has no
`--skip-server` / `bin/dev` arm; the Rails test asserts `log/test.log` is truncated to 0.

## Acceptance criteria

- [ ] `pnpm install` in an Isolation app keeps a single copy of each `@blazetrails/*` package, so `prepare` passes.
- [ ] `bin/setup.tt` mirrors Rails' setup.tt: `log:clear tmp:clear`, `--skip-server`, `bin/dev`.
- [ ] `bin_setup_test.rb`'s "bin setup" is ported in `packages/trailties/test/application/bin-setup.test.ts` and passes.
