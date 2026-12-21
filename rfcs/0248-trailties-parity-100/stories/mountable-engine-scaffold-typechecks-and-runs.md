---
title: "mountable-engine-scaffold-typechecks-and-runs"
status: in-progress
updated: 2026-12-21
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11664
claim: "2026-12-21T12:20:53Z"
assignee: "full-plugin-generated-classes-resolve-host-parent"
blocked-by: null
closed-reason: null
---

## Context

Moved from `generated-module-wrap-is-not-erasable-syntax`, whose `lib/` half landed: a generated `--mountable` plugin's `lib/` now loads under plain `node` through both `bin/trails` and `test/dummy/config/boot.ts`, and `bin/trails g controller widgets index` runs inside it.

Two things stop a scaffold generated inside the engine from type-checking and running its tests, seen on 2026-12-18 with a generated `bukkits` plugin:

- `bin/trails g controller widgets index` writes `app/controllers/bukkits/widgets-controller.js` and `app/helpers/bukkits/widgets-helper.js`, `.js` where the app generator writes `.ts`, and no test file.
- Booting `test/dummy/config/environment.ts` under `node` raises `LoadError: cannot load such file -- …/app/controllers/bukkits/application-controller.js`: the main loader asks for the built `.js` of the engine's `app/` files, which exist only after `trails build`.

Rails: `vendor/rails/v8.1.4.1/railties/test/generators/plugin_generator_test.rb` and `scaffold_generator_test.rb` under an isolated engine; trails templates `packages/trailties/lib/generators/test-unit/scaffold/templates/functional_test.ts.tt`, `api_functional_test.ts.tt`, which read `constGet(Object, "<Ns>::Engine")`.

## Acceptance criteria

- [ ] A generator run through a mountable plugin's `bin/trails` writes `.ts` files, as it does in an app.
- [ ] `bin/trails g scaffold product_line title:string` inside a generated mountable plugin produces files that type-check under the plugin's `tsconfig.json`.
- [ ] The scaffold's generated tests run and pass through the plugin's `bin/test`.
- [ ] The same holds for `--full`, `--mountable --api` and `--full --api` plugins, so the parked tests run un-skipped: `scaffold-generator.test.ts`'s seven "scaffold … inside … engine" tests (`scaffold_generator_test.rb:572-689`) and `scaffold-controller-generator.test.ts`'s "controller tests pass by default inside mountable engine" / "inside full engine" (`scaffold_controller_generator_test.rb`).
