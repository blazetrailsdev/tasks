---
title: "Concurrent vitest runs race on the precompiled-views fixture build"
status: in-progress
updated: 2026-12-05
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11165
claim: "2026-12-05T19:09:25Z"
assignee: "actionmailbox-postmark-ingress-secret-key-base-flake"
blocked-by: null
closed-reason: null
---

## Context

trails#11014 fixed a red on `main` (run 46912693763, `Rails API/Test Comparison`) by merging two background gates into one vitest process. The hazard behind it is still there.

- `vitest.config.ts:815-880`: the `other` project includes every `scripts/**` test and has `globalSetup: ["./packages/actionview/test/support/build-precompiled-fixtures.ts"]`.
- `packages/actionview/test/support/build-precompiled-fixtures.ts` calls `buildViews` for `packages/actionview/test-fixtures/precompiled` and `packages/actionpack/test/fixtures/precompiled`.
- `packages/trails-tsc/lib/build-views.ts:216-217` does `fs.rm(outViews, { recursive: true, force: true })` and then rewrites every shim and `.ts.map` (`:453-471`).

So any two `vitest run` processes in one checkout that both load the `other` project delete each other's `.trails/views` output. The CI symptom was a vitest unhandled error: `ENOENT ... packages/actionview/test-fixtures/precompiled/.trails/views/greetings/show.html.tse.ts.map`.

Nothing stops a later edit from reintroducing it: the `Start background gates` spec in `.github/workflows/ci.yml` (the `rails-comparison` job, run by `scripts/ci/bg-gates.mjs`) accepts any number of concurrent `vitest run` gates, and trails#11007 added the second one without any check going red. The reviewer on trails#11014 asked for a guard and it was left out of the priority-0 fix.

A second, smaller loose end from the same review: `railsComparisonScripts` (`scripts/parity/bump-dry-run/steps.ts:184-196`) matches `vitest run scripts/[\w-]+` for the first path argument only, so a later argument is read through the `scripts/...\.ts` alternative under a different spelling. The `covers` entry at `steps.ts:128` (`scripts/vendor-lock-citations.test.ts`) therefore depends on that test staying a non-first argument.

## Acceptance criteria

- Two concurrent `vitest run` processes in one checkout cannot fail on the precompiled-views fixture build. Either the global setup is safe to run concurrently (it does not delete output another process may be reading), or a test over `ci.yml` fails when a `bg-gates` spec holds more than one gate that runs vitest without an `after` edge between them. Pick one and state which in the PR.
- `railsComparisonScripts` reads every path argument of a `vitest run` command under one spelling, so a `covers` entry does not change when arguments are reordered; `scripts/parity/bump-dry-run/steps.test.ts` covers a multi-argument command.
- No skip, baseline row or `eslint-disable` is added.
