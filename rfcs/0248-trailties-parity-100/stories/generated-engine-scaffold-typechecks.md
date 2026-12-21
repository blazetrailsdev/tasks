---
title: "generated-engine-scaffold-typechecks"
status: in-progress
updated: 2026-12-21
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11679
claim: "2026-12-21T16:26:08Z"
assignee: "generated-engine-scaffold-typechecks"
blocked-by: null
closed-reason: null
---

## Context

Split from `mountable-engine-scaffold-typechecks-and-runs` (trails#11664), whose run half landed: a scaffold generated in a `--mountable` / `--full` / `--api` plugin now runs and passes its tests through `bin/trails test` (`packages/trailties/test/generators/scaffold-generator.test.ts`, `scaffold_generator_test.rb:572-689`).

Type-checking it does not pass. After `bin/trails g scaffold User name:string age:integer` in a `trails plugin new bukkits --mountable` plugin, `bin/trails build` (and `tsc -p tsconfig.json --noEmit`) reports, seen 2026-12-21:

- `app/controllers/bukkits/users-controller.ts`: `Property 'usersPath' does not exist on type 'UsersController'`. No route-helper declarations are generated for the engine's routes.
- `test/controllers/bukkits/users-controller.test.ts`: `usersUrl`, `newUserUrl`, `userUrl`, `editUserUrl` and the `bukkits_users` fixture accessor are missing, and `User` has no `name` / `age`. The attribute declarations the application build writes are not written for the engine's models.
- `test/dummy/config/routes.ts:6`: `mount(Bukkits.Engine)` does not type-check. `typeof Engine`'s `call` returns `unknown`, not `MountableApp`'s `RackResponse`.
- `test/dummy/vite.config.ts:3`: `@blazetrails/vite-plugin-trails` does not resolve. It is not in the plugin's `package.json`.
- `test/test-helper.ts:16` (`packages/trailties/lib/generators/trails/plugin/templates/test/test-helper.ts.tt`): `'ActiveSupport.TestCase' is possibly 'undefined'`.

## Acceptance criteria

- `bin/trails g scaffold product_line title:string` inside a generated `--mountable`, `--full`, `--mountable --api` and `--full --api` plugin produces files that type-check under the plugin's `tsconfig.json`, with no edits by hand.
- A test asserts that type check for at least the mountable and full plugins.
