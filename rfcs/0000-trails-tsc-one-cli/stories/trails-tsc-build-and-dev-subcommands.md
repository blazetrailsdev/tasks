---
title: "One trails-tsc build and dev: build views once, type-check once"
status: draft
updated: 2026-11-30
rfc: "0000-trails-tsc-one-cli"
cluster: one-cli
packages: [activerecord-cli, trails-tsc, trailties]
deps: [activerecord-cli-drops-trails-tsc-runtime-dep]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

On `examples/electron-writebook`, `trails-tsc-views build` takes 27.3 s and
`trails-tsc` takes 36 s, because it re-runs `buildViews` through
`buildConfiguredViews`. The TS7 check alone takes 8 s. A generated app runs
both commands (`prepare`, then `build`). `trails build`
(`trailties/lib/commands/build.ts`, `buildAutoload({ views: true })`) is a
third views entry point.

## Acceptance criteria

- [ ] `trails-tsc build` calls `buildViews` exactly once per tsconfig, then
      the TS7 check. A test asserts the call count.
- [ ] `trails-tsc dev` runs `watchViews` and re-checks on change.
- [ ] `build-templates`, `build-autoload` and `openapi` are forwarded to the
      views package when it is installed, and print a hint otherwise.
- [ ] `trails build` shares the same views path.
- [ ] The PR body records electron-writebook timings: prepare plus build goes
      from about 63 s to 40 s or less.
