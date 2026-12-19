---
title: "trailties-isolation-app-pnpm-install-single-copy"
status: in-progress
updated: 2026-12-19
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11575
claim: "2026-12-19T16:05:58Z"
assignee: "plugin-prerelease-generate-runs-npm-despite-skip-install"
blocked-by: null
closed-reason: null
---

## Context

Split from `trailties-isolation-app-pnpm-install-breaks-prepare`, whose PR converged
`packages/trailties/lib/generators/trails/app/templates/bin/setup.tt` onto
`vendor/rails/v8.0.5.2/railties/lib/rails/generators/rails/app/templates/bin/setup.tt`
(`log:clear tmp:clear`, `--skip-server`, `bin/dev`). Still open: `pnpm install` inside an
Isolation app (`packages/trailties/test/support/isolation/abstract-unit.ts:150`) re-links
`node_modules` and `prepare` (`trails-tsc-views build --views app/views`) fails with
`Cannot redefine property: Symbol(Symbol.hasInstance)` — a second copy of an
`@blazetrails/*` package is loaded.

## Acceptance criteria

- [ ] `pnpm install` in an Isolation app keeps a single copy of each `@blazetrails/*` package, so `prepare` passes.
- [ ] `vendor/rails/v8.0.5.2/railties/test/application/bin_setup_test.rb:12` "bin setup" ported into `packages/trailties/test/application/bin-setup.test.ts` and passing.
