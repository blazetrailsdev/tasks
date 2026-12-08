---
title: "Vendor view_component 4.25.0 and create @blazetrails/view-component, registered and parity-enrolled"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-setup
packages: ["view-component"]
deps: []
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Root story of the RFC (Design §1). Nothing vendors the gem today
(`grep -rn view_component vendor/sources.ts` finds nothing). The precedent is
warden's `warden-package-setup` (trails#11059): its vendor entry is
`vendor/sources.ts:350-366`, its lock row `vendor/sources.lock.json:267`.

- **Vendor entry.** Source `view_component`,
  `url: "https://github.com/ViewComponent/view_component.git"`,
  `ref: "v4.25.0"` (latest on rubygems.org, 2026-12-08), one package with
  `portedBy: "view-component"`, `libPath: "lib/view_component"`,
  `libEntryFile: "lib/view_component.rb"`, `extraLibPaths` for
  `app/controllers`, `app/controllers/concerns/view_component` and
  `lib/generators/view_component`, and `testPath: "test/sandbox/test"`. The
  comment cites this RFC as the pin's authority (the gem is not in
  `vendor/rails/v8.0.5.2/Gemfile.lock`). Regenerate `vendor/sources.lock.json`
  with `pnpm vendor:fetch`.
- **Package.** `packages/warden/package.json` is the template:
  `@blazetrails/view-component`, published, depending on
  `@blazetrails/actionview`, `@blazetrails/activesupport` and
  `@blazetrails/ruby-compat`. Add the root `tsconfig.json` reference and the
  vitest alias entries. A new package with tests also needs its
  `.github/workflows/ci.yml` lane registration and an entry in the
  `scripts/ci-suite-coverage.test.ts` fixture, or that test reds.
- **One real port** so `index.ts` is not empty: `lib/version.ts` for
  `vendor/view_component/v4.25.0/lib/view_component/version.rb:1-12`, and the namespace with its `ActiveSupport::Autoload`
  list for `vendor/view_component/v4.25.0/lib/view_component.rb:7-30`. `deprecation.rb` (8 lines) rides
  along.
- **Compare tooling.** `parity.config.ts` enrollment for `parity:api` and
  `parity:test`. The test mapping arm maps `test/sandbox/test/foo_test.rb` to
  `test/foo.test.ts`, keeping the `components/`, `generators/` and
  `initializers/` subdirectories.

## Acceptance criteria

- `pnpm vendor:fetch` populates `vendor/view_component/v4.25.0/{lib,app,test}`.
- `packages/view-component` builds, and a plain-node import of its built
  `dist/index.js` succeeds.
- `pnpm parity:api` and `pnpm parity:test` list `view-component`, and
  `parity:test` counts 813 Ruby tests in 45 files: every `*_test.rb` under
  `test/sandbox/test/`, including `components/`, `generators/` and
  `initializers/`.
- A change under `packages/view-component/` runs that package's tests in CI.
