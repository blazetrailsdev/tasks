---
title: "trailties-test-plugin-test-runner-and-engine"
status: blocked
updated: 2026-11-29
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps:
  - generated-plugin-bin-test-runs-in-harness
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-11-29T19:13:42Z"
assignee: "trailties-test-application-singletons-rest"
blocked-by: "waits on generated-plugin-bin-test-runs-in-harness: generated plugin bin/test does not run in the harness"
closed-reason: null
---

## Context

Split from trailties-test-test-runner-plugin-and-parser. No `PluginTestHelper` /
`PluginHelpers` port exists in `packages/trailties/test/support/` (Rails:
`vendor/rails/v8.0.5.2/railties/test/generators/plugin_test_helper.rb`,
`railties/test/plugin_helpers.rb`). Unported, all Miss:

- `vendor/rails/v8.0.5.2/railties/test/generators/plugin_test_runner_test.rb` (11): runs the
  generated plugin's `bin/test` in a subprocess.
- `vendor/rails/v8.0.5.2/railties/test/generators/test_runner_in_engine_test.rb` (2): `--full`
  plugin, `bin/trails test`, rerun snippet relative path.

Model the subprocess shape on `packages/trailties/test/application/test-runner.test.ts`.

## Acceptance criteria

- [ ] Port `generatePlugin` / `pluginFile` / `createTestFile` helpers at their Rails names.
- [ ] Both files matched with no Miss in `pnpm parity:test -- --package trailties`.
