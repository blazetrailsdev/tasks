---
title: "generated-plugin-bin-trails-cannot-boot"
status: in-progress
updated: 2026-12-20
rfc: "0248-trailties-parity-100"
cluster: null
packages: ["trailties"]
deps:
  - generated-module-wrap-is-not-erasable-syntax
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11616
claim: "2026-12-20T12:20:50Z"
assignee: "generated-plugin-bin-trails-cannot-boot"
blocked-by: null
closed-reason: null
---

## Context

`with_new_plugin` (`vendor/rails/v8.0.2/railties/test/plugin_helpers.rb:39-42`) generates a plugin and runs `bin/rails g controller`, `db:migrate` and `bin/rails test` inside it (`vendor/rails/v8.0.2/railties/test/generators/scaffold_controller_generator_test.rb:278-296`). A plugin from `trails plugin new bukkits --mountable` (with `node_modules/@blazetrails` symlinked, as `runAppUpdate` in `packages/trailties/test/generators/generators-test-helper.ts` does) cannot run any `bin/trails` command under Node 26:

- `bin/trails g controller dashboard foo` fails with `ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX`: `lib/bukkits/engine.ts` (from `packages/trailties/lib/generators/trails/plugin/templates/lib/...`) uses `export namespace`, which strip-only type stripping rejects.
- `bin/trails db:migrate` / `bin/trails test` fail with `Cannot find module .../lib/bukkits.js` imported from `test/dummy/config/boot.ts` (`import "../../../lib/bukkits.js"`); only `lib/bukkits.ts` exists.

## Acceptance criteria

- A freshly generated `--mountable` plugin runs `bin/trails g controller dashboard foo`, `bin/trails db:migrate TRAILS_ENV=test` and `bin/trails test` successfully. The `--full` half moved to `full-plugin-generated-classes-resolve-host-parent` (operator ruling, trails#11616).
- Unblocks `port-plugin-helpers-with-new-plugin`.
- Un-skips the eight `packages/trailties/test/generators/plugin-generator.test.ts` tests parked `// BLOCKED: generated-plugin-bin-trails-cannot-boot` (`vendor/rails/v8.1.4.1/railties/test/generators/plugin_generator_test.rb`), each of which fails today because the generated plugin's `bin/trails` or `bin/test` cannot resolve `@blazetrails/*` from its directory: "ensure that migration tasks work with mountable option", "plugin passes generated test", "generating controller inside mountable engine", "scaffold generator for mountable api plugins", "model with existent application record in mountable engine", "generate application mailer when does not exist in mountable engine", "generate mailer layouts when does not exist in mountable engine", "generate application job when does not exist in mountable engine".
