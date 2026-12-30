---
title: "parallel-trails-test-reads-a-null-configuration-in-a-generated-app"
status: in-progress
updated: 2026-12-30
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12089
claim: "2026-12-30T20:50:22Z"
assignee: "assertion-default-messages-evaluate-on-the-passing-path"
blocked-by: null
closed-reason: null
---

## Context

In a generated app, `PARALLEL_WORKERS=2 bin/trails test` with two one-line test files stops before any test runs:

```text
Running 2 tests in parallel using 2 processes
Cannot read properties of null (reading 'eagerLoad')
0 runs, 0 assertions, 0 failures, 1 errors, 0 skips
```

`packages/trailties/lib/test-unit/parallelize.ts:31` imports `packages/trailties/lib/testing/maintain-test-schema.ts` in Vitest's main process, and that file ends with `if (Trails.configuration!.eagerLoad)`. `Trails.configuration` is `null` there, so no application is set on the `Trails` that module sees. Which module instance the app's `test/global-setup.ts` booted has not been traced.

Measured while working on trails#12070, on an app from `trails new` with its packages symlinked to a trails worktree. The result is the same with and without that PR's Vite prebuild in `test/global-setup.ts`. An app installed from npm was not tried, so check first whether the symlinks cause it.

`packages/trailties/test/application/test-runner.test.ts` covers `PARALLEL_WORKERS` and passes on its own app layout.

Rails: `parallelize` forks after `test_helper` has booted the app (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/testing/parallelize_executor.rb`), and `maintain_test_schema` reads the same `Rails.configuration` (`vendor/rails/v8.1.4.1/railties/lib/rails/testing/maintain_test_schema.rb`).

## Acceptance criteria

- The cause is named: which `Trails` instance is unset, and whether an npm-installed app is affected.
- `PARALLEL_WORKERS=2 bin/trails test` passes in a `trails new` app with two test files, covered by a test on a generated app.
