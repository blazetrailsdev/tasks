---
title: "plugin-bin-test-inline-failure-output-matches-minitest"
status: in-progress
updated: 2026-12-21
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11653
claim: "2026-12-21T03:50:53Z"
assignee: "debug-exceptions-autoload-before-sync-build-stack"
blocked-by: null
closed-reason: null
---

## Context

`PluginTestRunnerTest#test_output_inline_by_default`
(`vendor/rails/v8.1.4.1/railties/test/generators/plugin_test_runner_test.rb:73-79`) expects
`Running:\n\nPostTest\nF\n\nFailure:\nPostTest#test_truth [...test/post_test.rb:6]:\nwups!\n\nbin/test <plugin_path>/test/post_test.rb:4`.
A generated plugin's `bin/test` run today prints, from `packages/trailties/lib/test-unit/vitest-reporter.ts`:

- no `# Running:` header (Minitest's `SummaryReporter#start`);
- the test's line for the failure location, where Minitest gives the assertion's line (`VitestResult#sourceLocation`);
- `wups!: expected false to be true // Object.is equality` where Minitest gives the message alone;
- `bin/trails test`, because `lib/plugin/test.ts`'s `TestUnitReporter.executable = "bin/test"` is set in the CLI process and the reporter runs in Vitest's (`Runner.run` does not pass `TRAILS_TEST_EXECUTABLE`);
- a path relative to the plugin root, because `VitestReporter#onInit` sets `TestUnitReporter.appRoot` to Vitest's root where Rails' `app_root` (`vendor/rails/v8.1.4.1/railties/lib/rails/test_unit/reporter.rb:94-103`) is `Rails.root`, the dummy app.

## Acceptance criteria

- [ ] `packages/trailties/test/generators/plugin-test-runner.test.ts` "output inline by default" runs un-skipped and asserts Rails' expectation (with `.test.ts` paths).
- [ ] `trailties-test-runner-in-engine` "rerun snippet is relative path" expectations are met by the same reporter.
