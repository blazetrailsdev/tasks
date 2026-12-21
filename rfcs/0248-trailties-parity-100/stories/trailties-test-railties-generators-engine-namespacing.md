---
title: "trailties-test-railties-generators-engine-namespacing"
status: in-progress
updated: 2026-12-21
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps:
  - generated-plugin-bin-trails-cannot-boot
  - generated-module-wrap-is-not-erasable-syntax
  - generators-port-module-namespacing
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11664
claim: "2026-12-21T12:20:53Z"
assignee: "full-plugin-generated-classes-resolve-host-parent"
blocked-by: null
closed-reason: null
---

## Context

Split from `trailties-test-generators-railties-application-orm-files`. That story's PR ported `vendor/rails/v8.0.5.2/railties/test/railties/generators_test.rb:124` "assert file with special characters" into `packages/trailties/test/trailties/generators.test.ts`. The other seven tests in that file build an engine with `rails plugin new foo_bar --full [--mountable]` (`:35-56`) and run `rails g` inside it (`:58-122`):

- `test_controllers_are_correctly_namespaced_when_engine_is_mountable` (`:58`)
- `test_models_are_correctly_namespaced_when_engine_is_mountable` (`:67`)
- `test_table_name_prefix_is_correctly_namespaced_when_engine_is_mountable` (`:76`)
- `test_helpers_are_correctly_namespaced_when_engine_is_mountable` (`:88`)
- `test_controllers_are_not_namespaced_when_engine_is_not_mountable` (`:97`)
- `test_models_are_not_namespaced_when_engine_is_not_mountable` (`:106`)
- `test_helpers_are_not_namespaced_when_engine_is_not_mountable` (`:115`)

They cannot pass yet. Running `bin/trails g controller topics` in a `trails plugin new foo_bar --full` engine fails with `ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX`, because the generated `lib/foo_bar/engine.ts` wraps the engine in `export namespace FooBar { … }`, which Node's strip-only mode rejects (verified 2026-12-08). The `--mountable` engine fails the same way.

## Acceptance criteria

- [ ] All seven tests are ported under their Rails names into `packages/trailties/test/trailties/generators.test.ts` and pass. The class's `destination_root` / `tmp_path` overrides (`:13-20`) are already there.
- [ ] No Miss is left for `railties/generators_test.rb` in `pnpm parity:test -- --package trailties`.
