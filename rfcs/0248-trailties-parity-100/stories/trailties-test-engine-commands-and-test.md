---
title: "trailties-test-engine-commands-and-test"
status: in-progress
updated: 2026-12-21
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps:
  - generated-plugin-bin-trails-cannot-boot
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11664
claim: "2026-12-21T12:20:53Z"
assignee: "full-plugin-generated-classes-resolve-host-parent"
blocked-by: null
closed-reason: null
---

## Context

Split from `trailties-test-railtie-and-engine-small-files-remainder`, which could not port these seven tests: a plugin generated with `trails plugin new bukkits --mountable` cannot boot `bin/trails`, because `PluginGenerator#wrapInModules` and `GeneratorBase#wrapWithNamespace` emit `export namespace`, which Node's type stripping rejects with `ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX`. `generated-plugin-bin-trails-cannot-boot` owns that fix.

Tests:

- `vendor/rails/v8.1.4.1/railties/test/engine/commands_test.rb` (6): "help command work inside engine", "runner command work inside engine", "console command work inside engine", "dbconsole command work inside engine", "server command work inside engine", "server command broadcast logs".
- `vendor/rails/v8.1.4.1/railties/test/engine/test_test.rb` (1): "automatically synchronize test schema".

Shape that was drafted and run, failing only on the generator bug:

- `setup` is `t._destinationRoot = Dir.mktmpdir("bukkits", File.join(TRAILS_FRAMEWORK_ROOT, "tmp"))` then `t.generatePlugin(root + "/bukkits", "--mountable")`, from `PluginHelpers` (`packages/trailties/test/support/plugin-helpers.ts`).
- Rails' `spawn_command` uses a PTY. trails' `IO.popen` is read-only, so stdin is piped: `printf 'quit\n' | exec bin/trails console 2>&1`, and output is awaited with `assertOutput` (`packages/trailties/test/support/console-helpers.ts`).
- `sqlite3` prints no prompt without a TTY, so dbconsole needs a `sqlite3 -interactive` shim first on `PATH`.
- The help and console tests pass vacuously against a plugin that fails to boot. Check the output positively before trusting a green.

## Acceptance criteria

- [ ] `packages/trailties/test/engine/commands.test.ts` ports the six tests with their Rails names.
- [ ] `packages/trailties/test/engine/test.test.ts` ports "automatically synchronize test schema".
- [ ] Each runs against a plugin whose `bin/trails` boots.
