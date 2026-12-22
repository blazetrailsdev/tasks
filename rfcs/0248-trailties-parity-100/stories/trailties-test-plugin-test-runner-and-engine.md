---
title: "trailties-test-plugin-test-runner-and-engine"
status: in-progress
updated: 2026-12-22
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps:
  - generated-plugin-bin-test-runs-in-harness
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11700
claim: "2026-12-22T03:44:33Z"
assignee: "trailties-test-plugin-test-runner-and-engine"
blocked-by: null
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

Overlap: trails#11599 ported `plugin_test_runner_test.rb` and the helpers
(`packages/trailties/test/generators/plugin-test-runner.test.ts`,
`test/support/plugin-helpers.ts`, `generators/plugin-test-helper.ts`). Its
"output inline by default" is `BLOCKED: plugin-bin-test-inline-failure-output-matches-minitest`
and "warnings option" is `PERMANENT-SKIP`. What is left here is
`test_runner_in_engine_test.rb`'s two tests, parked in
`packages/trailties/test/generators/test-runner-in-engine.test.ts` as
`BLOCKED: trailties-test-plugin-test-runner-and-engine`: a `--full` plugin's
`bin/trails test` must boot, and the rerun snippet needs the reporter fixes in
`plugin-bin-test-inline-failure-output-matches-minitest`.

## Acceptance criteria

- [x] Port `generatePlugin` / `pluginFile` / `createTestFile` helpers at their Rails names (trails#11599).
- [ ] `test-runner-in-engine.test.ts`'s two tests run un-skipped.
- [ ] Both files matched with no Miss in `pnpm parity:test -- --package trailties`.
